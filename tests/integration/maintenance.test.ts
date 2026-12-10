import request from "supertest";
import { app } from "../../src/app";

const testUser = {
    "name": "Test User",
    "email": "testuser@example.com",
    "password": "testpassword"
}

describe('Maintenance API', () => {

    let carId = '';
    let recordId = '';
    let token = '';

    beforeAll(async () => {
        await request(app)
            .post('/api/v1/auth/register')
            .send(testUser);
        const login = await request(app)
            .post('/api/v1/auth/login')
            .send({ "email": testUser.email, "password": testUser.password });
        token = login.body.token;

        const response = await request(app)
            .post('/api/v1/cars')
            .set('Authorization', `Bearer ${token}`)
            .send({ "make": "TestMake", "model": "TestModel" });
        carId = response.body._id;
    });

    afterAll(async () => {
        await request(app)
            .delete(`/api/v1/cars/${carId}`)
            .set('Authorization', `Bearer ${token}`);
    });

    it('creates a maintenance record', async () => {
        const response = await request(app)
            .post('/api/v1/maintenance')
            .set('Authorization', `Bearer ${token}`)
            .send({ "carId": carId, "type": "oil change", "date": "2026-09-15", "cost": 85 });
        expect(response.status).toBe(201);
        expect(response.body.carId).toBe(carId);
        recordId = response.body._id;
    });

    it('fails to create a record with bad data', async () => {
        const response = await request(app)
            .post('/api/v1/maintenance')
            .set('Authorization', `Bearer ${token}`)
            .send({ "carId": carId, "type": "car wash", "date": "not a date", "cost": -1 });
        expect(response.status).toBe(400);
    });

    it('returns all records', async () => {
        const response = await request(app)
            .get('/api/v1/maintenance');
        expect(response.status).toBe(200);
    });

    it('returns one record', async () => {
        const response = await request(app)
            .get(`/api/v1/maintenance/${recordId}`);
        expect(response.status).toBe(200);
        expect(response.body.cost).toBe(85);
    });

    it('returns 404 for a record that does not exist', async () => {
        const response = await request(app)
            .get('/api/v1/maintenance/cabcabcabcabcabcabcabcab');
        expect(response.status).toBe(404);
    });

    it('updates a record', async () => {
        const response = await request(app)
            .put(`/api/v1/maintenance/${recordId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ "carId": carId, "type": "oil change", "date": "2026-09-15", "cost": 95 });
        expect(response.status).toBe(200);
        expect(response.body.cost).toBe(95);
    });

    it('returns 404 when updating a record that does not exist', async () => {
        const response = await request(app)
            .put('/api/v1/maintenance/cabcabcabcabcabcabcabcab')
            .set('Authorization', `Bearer ${token}`)
            .send({ "carId": carId, "type": "oil change", "date": "2026-09-15", "cost": 95 });
        expect(response.status).toBe(404);
    });

    it('fails to update a record with bad data', async () => {
        const response = await request(app)
            .put(`/api/v1/maintenance/${recordId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ "carId": carId, "type": "oil change", "date": "2026-09-15", "cost": "ninety five" });
        expect(response.status).toBe(400);
    });

    it('deletes a record', async () => {
        const response = await request(app)
            .delete(`/api/v1/maintenance/${recordId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(200);
    });

    it('returns 404 when deleting a record that does not exist', async () => {
        const response = await request(app)
            .delete(`/api/v1/maintenance/${recordId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(404);
    });

});
import request from "supertest";
import { app } from "../../src/app";

const testCar = {
    "make": "TestMake",
    "model": "TestModel",
    "year": 2015,
    "mileage": 100000
}

const testUser = {
    "name": "Test User",
    "email": "testuser@example.com",
    "password": "testpassword"
}

describe('Cars API', () => {

    let carId = '';
    let token = '';

    beforeAll(async () => {
        await request(app)
            .post('/api/v1/auth/register')
            .send(testUser);
        const response = await request(app)
            .post('/api/v1/auth/login')
            .send({ "email": testUser.email, "password": testUser.password });
        token = response.body.token;
    });

    it('fails to create a car without a token', async () => {
        const response = await request(app)
            .post('/api/v1/cars')
            .send(testCar);
        expect(response.status).toBe(401);
    });

    it('creates a car', async () => {
        const response = await request(app)
            .post('/api/v1/cars')
            .set('Authorization', `Bearer ${token}`)
            .send(testCar);
        expect(response.status).toBe(201);
        expect(response.body.make).toBe('TestMake');
        carId = response.body._id;
    });

    it('fails to create a car with bad data', async () => {
        const response = await request(app)
            .post('/api/v1/cars')
            .set('Authorization', `Bearer ${token}`)
            .send({ ...testCar, "year": 1900 });
        expect(response.status).toBe(400);
    });

    it('returns all cars', async () => {
        const response = await request(app)
            .get('/api/v1/cars');
        expect(response.status).toBe(200);
    });

    it('returns one car', async () => {
        const response = await request(app)
            .get(`/api/v1/cars/${carId}`);
        expect(response.status).toBe(200);
        expect(response.body.model).toBe('TestModel');
    });

    it('returns 404 for a car that does not exist', async () => {
        const response = await request(app)
            .get('/api/v1/cars/cabcabcabcabcabcabcabcab');
        expect(response.status).toBe(404);
    });

    it('updates a car', async () => {
        const response = await request(app)
            .put(`/api/v1/cars/${carId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ ...testCar, "mileage": 110000 });
        expect(response.status).toBe(200);
        expect(response.body.mileage).toBe(110000);
    });

    it('returns 404 when updating a car that does not exist', async () => {
        const response = await request(app)
            .put('/api/v1/cars/cabcabcabcabcabcabcabcab')
            .set('Authorization', `Bearer ${token}`)
            .send(testCar);
        expect(response.status).toBe(404);
    });

    it('fails to update a car with bad data', async () => {
        const response = await request(app)
            .put(`/api/v1/cars/${carId}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ ...testCar, "mileage": -5 });
        expect(response.status).toBe(400);
    });

    it('deletes a car', async () => {
        const response = await request(app)
            .delete(`/api/v1/cars/${carId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(200);
    });

    it('returns 404 when deleting a car that does not exist', async () => {
        const response = await request(app)
            .delete(`/api/v1/cars/${carId}`)
            .set('Authorization', `Bearer ${token}`);
        expect(response.status).toBe(404);
    });

});
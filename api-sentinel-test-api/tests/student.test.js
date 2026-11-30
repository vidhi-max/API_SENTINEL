const request = require('supertest');
const app = require('../src/app');
const studentService = require('../src/services/studentService');

beforeEach(() => {
  studentService.reset();
});

describe('Student API', () => {
  test('GET /api/students returns all students', async () => {
    const response = await request(app).get('/api/students');
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveLength(2);
  });

  test('GET /api/students/:id returns one student', async () => {
    const response = await request(app).get('/api/students/1');
    expect(response.statusCode).toBe(200);
    expect(response.body.name).toBe('Aarav');
  });

  test('GET /api/students/:id returns 404 for an unknown student', async () => {
    const response = await request(app).get('/api/students/999');
    expect(response.statusCode).toBe(404);
  });

  test('POST /api/students creates a student', async () => {
    const response = await request(app)
      .post('/api/students')
      .send({ name: 'Vidhi', course: 'Computer Science' });

    expect(response.statusCode).toBe(201);
    expect(response.body.name).toBe('Vidhi');
  });

  test('POST /api/students validates required fields', async () => {
    const response = await request(app)
      .post('/api/students')
      .send({ name: 'Vidhi' });

    expect(response.statusCode).toBe(400);
  });
});

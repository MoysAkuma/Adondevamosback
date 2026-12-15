import { beforeEach, describe, expect, jest, test } from '@jest/globals';

const tripsService = { saveComment: jest.fn() };
const placesService = { saveComment: jest.fn() };

jest.unstable_mockModule('../../src/services/trips.service.js', () => ({ default: tripsService }));
jest.unstable_mockModule('../../src/services/places.service.js', () => ({ default: placesService }));

const { default: tripsController } = await import('../../src/controllers/trips.controller.js');
const { default: placesController } = await import('../../src/controllers/places.controller.js');

describe.each([
  ['trip', tripsController.createComment, tripsService, 'TripID'],
  ['place', placesController.createComment, placesService, 'PlaceID']
])('%s comment creation', (_kind, createComment, service, idParam) => {
  const parentId = 'c0a80123-1234-4234-8234-123456789abc';
  let req;
  let res;
  let next;

  beforeEach(() => {
    jest.clearAllMocks();
    req = {
      params: { [idParam]: '7' },
      user: { id: 12 },
      body: { title: ' Test ', body: ' Hello ', userid: 999, trip_id: 999, answer_to: parentId }
    };
    res = { successNoData: jest.fn() };
    next = jest.fn();
  });

  test('uses the authenticated author and maps the reply to the database field', async () => {
    await createComment(req, res, next);
    expect(service.saveComment).toHaveBeenCalledWith(7, {
      title: 'Test', body: 'Hello', userid: 12, answered_to: parentId
    });
    expect(res.successNoData).toHaveBeenCalledWith(201);
    expect(next).not.toHaveBeenCalled();
  });

  test('rejects invalid text and reply IDs without saving', async () => {
    req.body = { title: 'A', body: '  ', answer_to: 'invalid' };
    await createComment(req, res, next);
    expect(service.saveComment).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledWith(expect.objectContaining({ statusCode: 400 }));
  });
});

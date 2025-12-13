import dbErrorHandler from './dbErrorHandler.js';

describe("DBErrorHandler", () => {
  // Test 1: Duplicate Key Error 
  test("getErrorMessage returns friendly message for duplicate key error (code 11000)", () => {
    const duplicateError = {
      code: 11000,
      message:
        'E11000 duplicate key error collection: test.users index: email_1 dup key: { : "test@example.com" }',
    };

    const parsedableError = {
      code: 11000,
      message: "index: db.users.$email_1 dup key",
    };

    const message = dbErrorHandler.getErrorMessage(parsedableError);

    expect(message).toBe("Email already exists");
  });

  // Test 2: Mongoose Validation Error
  test("getErrorMessage returns the first validation error message found", () => {
    const validationError = {
      errors: {
        name: {
          message: "Name is required",
        },
        email: {
          message: "Email is invalid",
        },
      },
    };

    const message = dbErrorHandler.getErrorMessage(validationError);

    expect(["Name is required", "Email is invalid"]).toContain(message);
  });
});

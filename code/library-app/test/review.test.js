var { createReview } = require("../model/review");

test("whole star rating", () => {
  var review = createReview({ rating: "4", review: "Great book." });
  expect(review.rating).toBe(4);
});

test("half star rating", () => {
  var review = createReview({ rating: "4.5", review: "Great book." });
  expect(review.rating).toBe(4.5);
});

test("no rating", () => {
  var review = createReview({ rating: "", review: "Great book." });
  expect(review.rating).toBe(null);
});

test("review text is kept", () => {
  var review = createReview({ rating: "4", review: "Great book." });
  expect(review.review).toBe("Great book.");
});

test("review text is trimmed", () => {
  var review = createReview({ rating: "4", review: "  Great book.  " });
  expect(review.review).toBe("Great book.");
});

test("blank review", () => {
  var review = createReview({ rating: "4", review: "   " });
  expect(review.review).toBe(null);
});

test("less than one star unsuccessful rating", () => {
  expect(() => createReview({ rating: "0.5" })).toThrow(RangeError);
});

test("more than five stars unsuccessful rating", () => {
  expect(() => createReview({ rating: "5.5" })).toThrow(RangeError);
});

test("not a half step unsuccessful rating", () => {
  expect(() => createReview({ rating: "3.25" })).toThrow(RangeError);
});

test("not a number unsuccessful rating", () => {
  expect(() => createReview({ rating: "apple" })).toThrow(RangeError);
});

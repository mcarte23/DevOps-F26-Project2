/** The lowest allowed rating */
const MIN_RATING = 1;
/** Highest allowed rating */
const MAX_RATING = 5;
/** Converts a submitted rating to a number */
const parseRating = (value) => {
  if (value === undefined || value === null || value === "") {
    return null;
  }
  const rating = Number(value);
  const isHalfStep = Number.isInteger(rating * 2);
  if (!isHalfStep || rating < MIN_RATING || rating > MAX_RATING) {
    throw new RangeError(
      `rating must be from ${MIN_RATING} to ${MAX_RATING} in steps of 0.5`,
    );
  }
  return rating;
};
/**
 * Creats a review from submitted form fields
 * @param {*} fields 
 * @returns 
 */
const createReview = (fields = {}) => {
  const review = String(fields.review ?? "").trim();
  return {
    rating: parseRating(fields.rating),
    review: review === "" ? null : review,
  };
};

module.exports = { createReview };

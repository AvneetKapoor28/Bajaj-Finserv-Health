import { APP_CONSTANTS } from "../config/constants.js";

/** Helpers **/
function isNumber(str) {
  return /^-?\d+$/.test(str);
}

function isAlphabet(str) {
  return /^[A-Za-z]+$/.test(str);
}

/**
 * Build alternating caps of ALL alphabets (joined) in REVERSE order.
 * Example: ["A","ABCD","DOE"] -> "EoDdCbAa"
 */
function alternatingCapsReverse(str) {
  let out = "";
  let upper = true; 
  for (let i = str.length - 1; i >= 0; i--) {
    const ch = str[i];
    if (/[A-Za-z]/.test(ch)) {
      out += upper ? ch.toUpperCase() : ch.toLowerCase();
      upper = !upper;
    } else {
      out += ch;
    }
  }
  return out;
}

/** Controllers **/
export const getBfhl = (req, res) => {
  return res.status(200).json({ operation_code: 1 });
};

export const postBfhl = (req, res) => {
  const { data } = req.validatedBody; // populated by validation middleware

  const odd_numbers = [];
  const even_numbers = [];
  const alphabets = [];
  const special_characters = [];
  let sum = 0;

  for (const item of data) {
    const v = String(item).trim();
    if (v === "") continue;

    if (isNumber(v)) {
      const num = parseInt(v, 10);
      (num % 2 === 0 ? even_numbers : odd_numbers).push(v); // keep numbers as strings
      sum += num;
    } else if (isAlphabet(v)) {
      alphabets.push(v.toUpperCase());
    } else {
      // Everything else is a special character
      special_characters.push(v);
    }
  }

  const concat_string = alternatingCapsReverse(alphabets.join(""));

  const payload = {
    is_success: true,
    user_id: APP_CONSTANTS.USER_ID,
    email: APP_CONSTANTS.EMAIL_ID,
    roll_number: APP_CONSTANTS.ROLL_NO,
    odd_numbers,
    even_numbers,
    alphabets,
    special_characters,
    sum: String(sum),
    concat_string
  };

  return res.status(200).json(payload);
};

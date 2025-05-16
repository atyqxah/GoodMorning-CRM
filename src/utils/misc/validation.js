/**
 * to check phone number, email and name format
 * @param {Object} data { number, name, email }
 * @param {*} callback { result, field, message }
 */
const checkInputFormat = (data) => {
  const { name, number, email, nric, sPayFullName, sPayMobileNo, boostNumber, phone } = data;
  let field = null;
  let message = null;
  let result = true;

  if (name || sPayFullName) {
    const nameRegex = /^[a-zA-Z '/]+$/;
    if (!nameRegex.test(name) || !nameRegex.test(sPayFullName)) {
      field = "name";
      message = 'Please avoid using special characters in "Name" input field';
      result = false;
    }
  }
  if (sPayMobileNo) {
    const numberRegex = /^(01)[0-46-9]([0-9]){7,8}$/;
    if (!numberRegex.test(sPayMobileNo)) {
      field = "number";
      message = "You have entered an invalid phone number";
      result = false;
    }
  }
  if (boostNumber) {
    const numberRegex = /^(01)[0-46-9]([0-9]){7,8}$/;
    if (!numberRegex.test(boostNumber)) {
      field = "number";
      message = "You have entered an invalid phone number";
      result = false;
    }
  }
  if (number) {
    const numberRegex = /^(01)[0-46-9]([0-9]){7,8}$/;
    if (!numberRegex.test(number)) {
      field = "number";
      message = "You have entered an invalid phone number";
      result = false;
    }
  }
  if (phone) {
    const numberRegex = /^(1)[0-46-9]([0-9]){7,8}$/;
    if (!numberRegex.test(phone)) {
      field = "number";
      message = "You have entered an invalid phone number";
      result = false;
    }
  }
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      field = "email";
      message = "You have entered an invalid email";
      result = false;
    }
  }
  if (nric) {
    const otherRegex = /\D/g;
    if (nric.length !== 12 || otherRegex.test(nric)) {
      field = "nric";
      message = "You have entered an invalid NRIC number";
      result = false;
    }
  }
  return { result, field, message };
};

const isValidDate = (dateString) => {
  // Regular expression for yyyy-mm-dd format with minimum 2 digits for day and month
  const dateRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/;

  if (!dateRegex.test(dateString)) {
    return false; // Date format doesn't match
  }

  // Split the string into year, month, and day parts
  const [year, month, day] = dateString.split('-').map(Number);

  // Validate year, month, and day ranges
  const maxYear = new Date().getFullYear(); // Get current year
  if (year < 1900 || year > maxYear || month === 0 || month > 12) {
    return false; // Invalid year or month
  }

  // Check for leap year and validate day accordingly
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  const maxDaysInMonth = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (day < 1 || day > maxDaysInMonth[month - 1]) {
    return false; // Invalid day
  }

  return true; // Date is valid
};

// // Example usage:
// console.log(isValidDate('9/02/2024'));  // false (day is less than two digits)
// console.log(isValidDate('01/1/2024'));  // false (month is less than two digits)
// console.log(isValidDate('01/02/2024')); // true
// console.log(isValidDate('12/05/2024')); // true

export { checkInputFormat, isValidDate };
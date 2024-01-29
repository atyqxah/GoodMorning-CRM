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
    const nameRegex = /^[a-zA-Z ]+$/;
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

export default checkInputFormat;

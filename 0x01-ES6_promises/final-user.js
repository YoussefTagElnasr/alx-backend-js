import signUpUser from './user-promise.js';
import uploadPhoto from './photo-reject.js';

export default function handleProfileSignup(firstName, lastName, fileName) {
  return Promise
    .allSettled([signUpUser(firstName, lastName), uploadPhoto(fileName)])
}

console.log(handleProfileSignup("Bob", "Dylan", "bob_dylan.jpg"));

const response = handleProfileSignup("Bob", "Dylan", "bob_dylan.jpg");
response.then((res) => {
    console.log(res);
})
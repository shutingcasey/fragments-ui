// src/app.js

import { signIn, signOut, getUser } from './auth';
import { getUserFragments } from './api';

async function init() {
  // Get our UI elements
  const userSection = document.querySelector('#user');
  const loginBtn = document.querySelector('#login');
  const logoutBtn = document.querySelector('#logout');

  // Wire up event handlers
  loginBtn.onclick = () => signIn();
  logoutBtn.onclick = () => signOut();

  // See if we're signed in
  const user = await getUser();

  if (!user) {
    userSection.hidden = true;
    loginBtn.disabled = false;
    return;
  }
  
   // Do an authenticated request to the fragments API server and log the result
  const userFragments = await getUserFragments(user);

  // TODO: later in the course, we will show all the user's fragments in the HTML...
  
  userSection.hidden = false;
  userSection.querySelector('.username').innerText = user.username;
  loginBtn.disabled = true;


}

addEventListener('DOMContentLoaded', init);

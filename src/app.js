// src/app.js

import { signIn, signOut, getUser } from './auth';
import { getUserFragments, createFragment } from './api';

async function init() {
  // Get UI elements
  const userSection = document.querySelector('#user');
  const loginBtn = document.querySelector('#login');
  const logoutBtn = document.querySelector('#logout');

  const createFragmentSection = document.querySelector('#createFragment');
  const fragmentsSection = document.querySelector('#fragments');

  const usernameSpan = document.querySelector('.username');
  const emailSpan = document.querySelector('.email');

  const fragmentForm = document.querySelector('#fragmentForm');
  const fragmentText = document.querySelector('#fragmentText');
  const fragmentList = document.querySelector('#fragmentList');
  const statusMessage = document.querySelector('#statusMessage');

  // Wire up login/logout buttons
  loginBtn.onclick = () => signIn();
  logoutBtn.onclick = () => signOut();

  // Check if user is signed in
  const user = await getUser();

  if (!user) {
    userSection.hidden = true;
    createFragmentSection.hidden = true;
    fragmentsSection.hidden = true;
    loginBtn.disabled = false;
    logoutBtn.disabled = true;
    return;
  }

  // Show signed-in UI
  userSection.hidden = false;
  createFragmentSection.hidden = false;
  fragmentsSection.hidden = false;

  usernameSpan.innerText = user.username;
  emailSpan.innerText = user.email;

  loginBtn.disabled = true;
  logoutBtn.disabled = false;

  // Load fragments when page starts
  await loadFragments(user, fragmentList, statusMessage);

  // Handle form submit
  fragmentForm.onsubmit = async (event) => {
    event.preventDefault();

    const text = fragmentText.value.trim();

    if (!text) {
      statusMessage.innerText = 'Please enter some text first.';
      return;
    }

    try {
      statusMessage.innerText = 'Creating fragment...';

      await createFragment(user, text, 'text/plain');

      statusMessage.innerText = 'Fragment created successfully.';
      fragmentText.value = '';

      await loadFragments(user, fragmentList, statusMessage);
    } catch (err) {
      statusMessage.innerText = `Error creating fragment: ${err.message}`;
    }
  };
}

async function loadFragments(user, fragmentList, statusMessage) {
  try {
    const userFragments = await getUserFragments(user);
    fragmentList.innerText = JSON.stringify(userFragments, null, 2);
  } catch (err) {
    fragmentList.innerText = '';
    statusMessage.innerText = `Error loading fragments: ${err.message}`;
  }
}

addEventListener('DOMContentLoaded', init);
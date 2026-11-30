const wait = (ms = 500) => new Promise((r) => setTimeout(r, ms));
export const authService = {
  async login(email, password) {
    await wait();
    if (!email || !password) throw Error('Enter your email and password.');
    const user = {
      name: email
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
    };
    localStorage.setItem('nexora-user', JSON.stringify(user));
    return user;
  },
  async register(name, email, password) {
    await wait();
    if (!name || !email || password.length < 6)
      throw Error('Please complete all fields. Password must be at least 6 characters.');
    const user = { name, email };
    localStorage.setItem('nexora-user', JSON.stringify(user));
    return user;
  },
  logout() {
    localStorage.removeItem('nexora-user');
  },
};
export const aiService = {
  async reply(prompt) {
    await wait(1300);
    if (/websocket/i.test(prompt))
      return 'WebSockets create a **persistent, bidirectional connection** between a client and server. Once the handshake is complete, either side can send data at any time without opening a new HTTP request for every message.\n\nFor NEXORA, this means messages, presence and typing events can move instantly between collaborators.';
    if (/debug|error|bug/i.test(prompt))
      return 'Let’s narrow it down. Check the browser console and server response first, then verify the request payload and the state update that follows. Share the error text or code snippet and I can help trace it.';
    return `Here’s a useful way to approach that:\n\n1. **Start with the outcome.** Define what the team needs to accomplish.\n2. **Make the next step visible.** Turn the idea into a small, actionable task.\n3. **Keep context together.** Capture decisions beside the conversation that created them.\n\nWant me to turn this into a more detailed plan?`;
  },
};
export const socketService = {
  connect() {
    console.info('[NEXORA] Socket adapter ready. No live connection configured.');
    return null;
  },
  emit(event, payload) {
    console.info(`[NEXORA socket placeholder] ${event}`, payload);
  },
  on() {
    return () => {};
  },
};

class Store {
    constructor() {
        this.state = { darkMode: false };
        this.listeners = [];
    }

    getState() {
        return this.state;
    }

    setState(updates) {
        this.state = { ...this.state, ...updates };
        this.listeners.forEach(listener => listener(this.state));
    }

    subscribe(listener) {
        this.listeners.push(listener);
        listener(this.state); // call immediately with current state
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    toggleDarkMode() {
        this.setState({ darkMode: !this.state.darkMode });
    }
}

export const store = new Store();

// This part applies/removes the 'dark' class on <body>
store.subscribe((state) => {
    if (state.darkMode) {
        document.body.classList.add('dark');
    } else {
        document.body.classList.remove('dark');
    }
});
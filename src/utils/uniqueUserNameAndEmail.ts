export function uniqueName(): string {
    return `TestUser${Date.now()}`;
}

export function uniqueEmail(): string {
    return `testuser${Date.now()}@example.com`;
}

// console.log(uniqueName());
// console.log(uniqueEmail());
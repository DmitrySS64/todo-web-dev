export function createIdentity() {
  const values = crypto.getRandomValues(new Uint32Array(4))
  return {
    id: Array.from(values, (value) => value.toString(16).padStart(8, '0')).join(''),
    createdAt: Date.now(),
  }
}

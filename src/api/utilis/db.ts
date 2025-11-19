export class LocalStorageDb {
  private key: string;

  constructor(key: string) {
    this.key = key;
  }
  loadDB<T>(): T | null {
    try {
      const json = localStorage.getItem(this.key);
      return json ? JSON.parse(json) : null;
    } catch {
      throw new Error('cant load db');
    }
  }

  saveDB(db: any) {
    localStorage.setItem(this.key, JSON.stringify(db));
  }

  loadId(): number {
    const stored = localStorage.getItem(this.key + '_Id');
    return stored ? parseInt(stored, 10) : 2;
  }

  saveId(id: string) {
    localStorage.setItem(this.key + '_Id', String(id));
  }
}

import { describe, it, expect, mock, beforeAll, afterAll } from "bun:test";

// Mock environment variable
const originalDatabaseUrl = process.env.DATABASE_URL;
process.env.DATABASE_URL = "postgres://mock";

// Helper for mocking columns with chaining
const mockColumn = () => ({
  primaryKey: mock(() => mockColumn()),
  notNull: mock(() => mockColumn()),
  unique: mock(() => mockColumn()),
  default: mock(() => mockColumn()),
  defaultNow: mock(() => mockColumn()),
  references: mock(() => mockColumn()),
  $inferSelect: {},
});

// Mock dependencies BEFORE importing anything
mock.module("drizzle-orm", () => ({
  eq: mock(() => ({})),
  desc: mock(() => ({})),
  // Any other exports needed directly from drizzle-orm
}));

mock.module("drizzle-orm/pg-core", () => ({
  pgTable: mock(() => ({})),
  text: mock(() => mockColumn()),
  serial: mock(() => mockColumn()),
  integer: mock(() => mockColumn()),
  boolean: mock(() => mockColumn()),
  timestamp: mock(() => mockColumn()),
}));

mock.module("drizzle-zod", () => ({
  createInsertSchema: mock(() => ({
    pick: mock(() => ({})),
    omit: mock(() => ({}))
  }))
}));

mock.module("zod", () => ({
  z: { infer: {} }
}));

// Mock db
const mockThen = (resolve: any) => resolve([]);
const mockOrderBy = mock(() => ({ then: mockThen }));
const mockWhere = mock(() => ({ orderBy: mockOrderBy }));
const mockFrom = mock(() => ({
  where: mockWhere,
  orderBy: mockOrderBy
}));
const mockSelect = mock(() => ({ from: mockFrom }));

mock.module("./db", () => ({
  db: {
    select: mockSelect,
    insert: mock(() => ({ values: mock(() => ({ returning: mock(() => ({ then: mockThen })) })) })),
    update: mock(() => ({ set: mock(() => ({ where: mock(() => ({ then: mockThen })) })) })),
  }
}));

// Import storage after mocking
const { storage } = await import("./storage");

describe("storage.getDiaries", () => {
  it("should use .where() when filterPublic is true", async () => {
    mockWhere.mockClear();
    mockOrderBy.mockClear();
    mockFrom.mockClear();

    await storage.getDiaries(true);

    // With optimization, it should call where()
    expect(mockWhere).toHaveBeenCalled();
  });

  it("should NOT use .where() when filterPublic is false", async () => {
    mockWhere.mockClear();
    mockOrderBy.mockClear();
    mockFrom.mockClear();

    await storage.getDiaries(false);

    expect(mockWhere).not.toHaveBeenCalled();
    expect(mockOrderBy).toHaveBeenCalled();
  });

  afterAll(() => {
    process.env.DATABASE_URL = originalDatabaseUrl;
  });
});

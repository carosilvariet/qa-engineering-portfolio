-- Synthetic SQLite fixture. Reference date for this exercise: 2030-01-01.
CREATE TABLE providers (
  id INTEGER PRIMARY KEY,
  active INTEGER NOT NULL CHECK (active IN (0, 1))
);

CREATE TABLE appointments (
  id INTEGER PRIMARY KEY,
  provider_id INTEGER NOT NULL REFERENCES providers(id),
  starts_at TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('booked', 'pending', 'completed', 'cancelled'))
);

INSERT INTO providers VALUES (1, 1), (2, 0), (3, 1);
INSERT INTO appointments VALUES
  (101, 1, '2030-01-02 10:00', 'booked'),
  (102, 1, '2030-01-02 10:00', 'pending'),
  (103, 1, '2030-01-02 10:00', 'cancelled'),
  (104, 2, '2030-01-03 09:00', 'booked'),
  (105, 2, '2029-12-30 09:00', 'completed');

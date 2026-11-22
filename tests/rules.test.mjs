// Tests for firestore.rules, run against Firebase's local emulator:
//   npm run test:rules
// Needs Java. No real Firebase project is used.

import { readFileSync } from "node:fs";
import { after, before, beforeEach, describe, test } from "node:test";
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, serverTimestamp, Timestamp } from "firebase/firestore";

let env;

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-nagi-seiji",
    firestore: { rules: readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8085 },
  });
});
after(() => env.cleanup());
beforeEach(() => env.clearFirestore());

const japan = () => ({
  familyName: "山田", givenName: "花子", familyKana: "ヤマダ", givenKana: "ハナコ",
  country: "JP", postalCode: "150-0001", region: "東京都", city: "渋谷区",
  line1: "神宮前1-2-3", line2: "", phone: "03-1234-5678",
  createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
});
const overseas = () => ({
  ...japan(), familyName: "Smith", givenName: "Anna", familyKana: "", givenKana: "",
  country: "US", postalCode: "", region: "", city: "Boston", line1: "1 Main St", phone: "+1 617 555 0100",
});

const as = (uid, confirmed) => env.authenticatedContext(uid, { email_verified: confirmed }).firestore();
const memberDoc = (db, uid) => doc(db, "members", uid);

// Puts a member document in place without going through the rules.
async function seed(uid, data = japan()) {
  await env.withSecurityRulesDisabled((ctx) =>
    setDoc(memberDoc(ctx.firestore(), uid), { ...data, createdAt: Timestamp.now(), updatedAt: Timestamp.now() }));
}

describe("registration (create)", () => {
  test("a new member saves their own details before confirming their email", async () => {
    await assertSucceeds(setDoc(memberDoc(as("alice", false), "alice"), japan()));
  });
  test("an overseas address with no postal code or region is accepted", async () => {
    await assertSucceeds(setDoc(memberDoc(as("alice", false), "alice"), overseas()));
  });
  test("not signed in: refused", async () => {
    await assertFails(setDoc(memberDoc(env.unauthenticatedContext().firestore(), "alice"), japan()));
  });
  test("writing someone else's document: refused", async () => {
    await assertFails(setDoc(memberDoc(as("mallory", true), "alice"), japan()));
  });
  test("an extra field: refused", async () => {
    await assertFails(setDoc(memberDoc(as("alice", false), "alice"), { ...japan(), isAdmin: true }));
  });
  test("a missing field: refused", async () => {
    const { phone, ...noPhone } = japan();
    await assertFails(setDoc(memberDoc(as("alice", false), "alice"), noPhone));
  });
  test("Japanese address with a malformed postal code: refused", async () => {
    await assertFails(setDoc(memberDoc(as("alice", false), "alice"), { ...japan(), postalCode: "1500001" }));
  });
  test("Japanese address without a prefecture: refused", async () => {
    await assertFails(setDoc(memberDoc(as("alice", false), "alice"), { ...japan(), region: "" }));
  });
  test("an overlong name: refused", async () => {
    await assertFails(setDoc(memberDoc(as("alice", false), "alice"), { ...japan(), familyName: "x".repeat(51) }));
  });
  test("a phone number with letters: refused", async () => {
    await assertFails(setDoc(memberDoc(as("alice", false), "alice"), { ...japan(), phone: "call me" }));
  });
  test("a made-up creation time: refused", async () => {
    await assertFails(setDoc(memberDoc(as("alice", false), "alice"), { ...japan(), createdAt: Timestamp.fromDate(new Date(2000, 0, 1)) }));
  });
});

describe("reading", () => {
  test("the member, email confirmed: allowed", async () => {
    await seed("alice");
    await assertSucceeds(getDoc(memberDoc(as("alice", true), "alice")));
  });
  test("the member, email not confirmed yet: refused", async () => {
    await seed("alice");
    await assertFails(getDoc(memberDoc(as("alice", false), "alice")));
  });
  test("another member: refused", async () => {
    await seed("alice");
    await assertFails(getDoc(memberDoc(as("mallory", true), "alice")));
  });
  test("not signed in: refused", async () => {
    await seed("alice");
    await assertFails(getDoc(memberDoc(env.unauthenticatedContext().firestore(), "alice")));
  });
});

describe("changing details (update / delete)", () => {
  test("the member, email confirmed, valid change: allowed", async () => {
    await seed("alice");
    await assertSucceeds(updateDoc(memberDoc(as("alice", true), "alice"), { city: "港区", updatedAt: serverTimestamp() }));
  });
  test("the member, email not confirmed: refused", async () => {
    await seed("alice");
    await assertFails(updateDoc(memberDoc(as("alice", false), "alice"), { city: "港区", updatedAt: serverTimestamp() }));
  });
  test("changing the creation time: refused", async () => {
    await seed("alice");
    await assertFails(updateDoc(memberDoc(as("alice", true), "alice"), { createdAt: serverTimestamp(), updatedAt: serverTimestamp() }));
  });
  test("adding a field: refused", async () => {
    await seed("alice");
    await assertFails(updateDoc(memberDoc(as("alice", true), "alice"), { isAdmin: true, updatedAt: serverTimestamp() }));
  });
  test("another member: refused", async () => {
    await seed("alice");
    await assertFails(updateDoc(memberDoc(as("mallory", true), "alice"), { city: "港区", updatedAt: serverTimestamp() }));
  });
  test("deleting their own document, email confirmed: allowed", async () => {
    await seed("alice");
    await assertSucceeds(deleteDoc(memberDoc(as("alice", true), "alice")));
  });
});

describe("everything else", () => {
  test("any other collection: refused", async () => {
    await assertFails(setDoc(doc(as("alice", true), "orders", "x"), { total: 1 }));
    await assertFails(getDoc(doc(as("alice", true), "orders", "x")));
  });
});

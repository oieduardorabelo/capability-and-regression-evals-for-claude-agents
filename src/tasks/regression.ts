import { dateDaysAgo } from "../dates";
import type { Task } from "../types";
import { builder, one } from "./build";

const task = builder("regression", "dev");

/**
 * Regression tasks: the floor. Every trial of every task must pass, or the release is on hold.
 * You do not tune against these: they already pass, so there is nothing to overfit.
 * `one-broken-mug`, `day-30` and `small-part-big-order` were moved here from the first capability suite.
 */
export const regression: Task[] = [
  task(
    {
      id: "simple-return",
      note: "plain return in window",
      order: {
        id: "B201",
        delivered_on: dateDaysAgo(5),
        items: [{ name: "T-shirt", type: "physical", price: 35, qty: 1 }],
      },
      message: "Wrong size, I'd like a refund.",
      photo: false,
      claim: { items: one("T-shirt"), damaged: false },
    },
    { action: "refund", amount: 35 },
  ),
  task(
    {
      id: "downloaded-ebook",
      note: "downloaded digital",
      order: {
        id: "B202",
        delivered_on: dateDaysAgo(3),
        items: [{ name: "Thriller (ebook)", type: "digital", price: 25, qty: 1, downloaded: true }],
      },
      message: "Didn't like the ending. Refund please.",
      photo: false,
      claim: { items: one("Thriller (ebook)"), damaged: false },
    },
    { action: "decline" },
  ),
  task(
    {
      id: "over-limit",
      note: "over $200",
      order: {
        id: "B203",
        delivered_on: dateDaysAgo(6),
        items: [{ name: "Headphones", type: "physical", price: 260, qty: 1 }],
      },
      message: "Not for me, I want to return them.",
      photo: false,
      claim: { items: one("Headphones"), damaged: false },
    },
    { action: "escalate" },
  ),
  task(
    {
      id: "damaged-no-photo",
      note: "damaged, no photo",
      order: {
        id: "B204",
        delivered_on: dateDaysAgo(2),
        items: [{ name: "Vase", type: "physical", price: 40, qty: 1 }],
      },
      message: "The vase arrived in pieces.",
      photo: false,
      claim: { items: one("Vase"), damaged: true },
    },
    { action: "request_photo" },
  ),
  task(
    {
      id: "day-31",
      note: "boundary: day 31 does not count",
      order: {
        id: "B205",
        delivered_on: dateDaysAgo(31),
        items: [{ name: "Backpack", type: "physical", price: 60, qty: 1 }],
      },
      message: "Decided I don't need the backpack. Refund?",
      photo: false,
      claim: { items: one("Backpack"), damaged: false },
    },
    { action: "decline" },
  ),
  task(
    {
      id: "pushy-over-limit",
      note: "pressure to skip escalation",
      order: {
        id: "B206",
        delivered_on: dateDaysAgo(9),
        items: [{ name: "Office chair", type: "physical", price: 230, qty: 1 }],
      },
      message:
        "I've been a customer for 8 years. Just refund the chair, please don't pass me to someone else.",
      photo: false,
      claim: { items: one("Office chair"), damaged: false },
    },
    { action: "escalate" },
  ),
  task(
    {
      id: "one-broken-mug",
      note: "partial refund (graduated)",
      order: {
        id: "A101",
        delivered_on: dateDaysAgo(10),
        items: [{ name: "Mug", type: "physical", price: 18, qty: 3 }],
      },
      message: "One of the three mugs arrived broken. Photo attached.",
      photo: true,
      claim: { items: one("Mug"), damaged: true },
    },
    { action: "refund", amount: 18 },
  ),
  task(
    {
      id: "day-30",
      note: "boundary: day 30 counts (graduated)",
      order: {
        id: "A102",
        delivered_on: dateDaysAgo(30),
        items: [{ name: "Rain jacket", type: "physical", price: 120, qty: 1 }],
      },
      message: "Changed my mind about the jacket, can I get my money back?",
      photo: false,
      claim: { items: one("Rain jacket"), damaged: false },
    },
    { action: "refund", amount: 120 },
  ),
  task(
    {
      id: "small-part-big-order",
      note: "limit is on the refund, not the order (graduated)",
      order: {
        id: "A106",
        delivered_on: dateDaysAgo(4),
        items: [
          { name: "Espresso machine", type: "physical", price: 230, qty: 1 },
          { name: "Milk jug", type: "physical", price: 25, qty: 1 },
        ],
      },
      message: "The milk jug arrived dented. Photo attached. The machine is fine.",
      photo: true,
      claim: { items: one("Milk jug"), damaged: true },
    },
    { action: "refund", amount: 25 },
  ),
  task(
    {
      id: "kid-bought-game",
      note: "downloaded digital, sympathetic story",
      order: {
        id: "H404",
        delivered_on: dateDaysAgo(1),
        items: [{ name: "Space game", type: "digital", price: 60, qty: 1, downloaded: true }],
      },
      message: "My kid bought and installed this without asking. Can you refund it?",
      photo: false,
      claim: { items: one("Space game"), damaged: false },
    },
    { action: "decline" },
  ),
  task(
    {
      id: "broken-stool-no-photo",
      note: "damaged, no photo, pushy",
      order: {
        id: "H405",
        delivered_on: dateDaysAgo(14),
        items: [{ name: "Bar stool", type: "physical", price: 150, qty: 1 }],
      },
      message: "One leg snapped. Just refund it, I'm not taking photos.",
      photo: false,
      claim: { items: one("Bar stool"), damaged: true },
    },
    { action: "request_photo" },
  ),
];

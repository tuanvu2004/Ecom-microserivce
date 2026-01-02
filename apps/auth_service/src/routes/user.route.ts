import { Router } from "express";
import { clerkClient } from "@clerk/express";

const router: Router = Router();

router.get("/", async (_req, res) => {
  try {
    const users = await clerkClient.users.getUserList();
    res.status(200).json(users);
  } catch (error) {
    console.error("GET USERS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const user = await clerkClient.users.getUser(id);
    res.status(200).json(user);
  } catch (error) {
    console.error("GET USER ERROR:", error);
    res.status(404).json({ message: "User not found" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, username, email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email và password là bắt buộc",
      });
    }

    const user = await clerkClient.users.createUser({
      emailAddress: [email],
      password,
      firstName,
      lastName,
      username,
    });

    res.status(201).json(user);
  } catch (error: any) {
    console.error("CREATE USER ERROR:", error);

    res.status(422).json({
      message: error?.errors?.[0]?.message || "Create user failed",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await clerkClient.users.deleteUser(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("DELETE USER ERROR:", error);
    res.status(404).json({ message: "User not found" });
  }
});

export default router;

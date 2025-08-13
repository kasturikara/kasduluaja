import { supabase } from "./supabase-client";

export async function getAuth({
  credentials,
  rememberMe,
}: {
  credentials: { username: string; password: string };
  rememberMe: boolean;
}) {
  try {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("username", credentials.username)
      .eq("password", credentials.password)
      .single();

    if (error || !data) throw new Error("Invalid credentials");

    // store user data in session or local storage based on rememberMe
    if (rememberMe) {
      localStorage.setItem("user", JSON.stringify(data));
    } else {
      sessionStorage.setItem("user", JSON.stringify(data));
    }

    return data;
  } catch (error) {
    console.error("Error during authentication:", error);
  }
}

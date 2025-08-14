import { supabase } from "./supabase-client";

export async function getTotalCash(): Promise<number | null> {
  const { data, error } = await supabase
    .from("transactions")
    .select("type, amount");

  if (error) {
    console.error("Error fetching transactions:", error);
    return null;
  }

  if (!data) return 0;

  const totalIn = data
    .filter((t) => t.type === "in")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalOut = data
    .filter((t) => t.type === "out")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  return totalIn - totalOut;
}

"use client";
import { createClient } from "@supabase/supabase-js";
const supabase = createClient("https://demoproj.supabase.co", process.env.NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY!);
const KEY = "eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNzAwMDAwMDAwfQ.abcdefghijklmnop";
export default function Signup() {
  async function save(e: any) {
    e.preventDefault();
    const name = e.target.name.value;
    console.log("token", KEY);
    await supabase.from("posts").insert({ body: name });
  }
  return <form onSubmit={save}><input name="name" required /><button>Go</button></form>;
}

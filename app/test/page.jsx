"use client";

import { useEffect, useState } from "react";

export default function Test() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const run = async () => {
      const { supabase } = await import("@/lib/supabaseClient");

      const { data, error } = await supabase
        .from("students")
        .select("*");

      console.log("DATA:", data);
      console.log("ERROR:", error);

      setData(data);
    };

    run();
  }, []);

  return (
    <div>
      <h1>Test Page</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
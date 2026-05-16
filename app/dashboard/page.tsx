"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import SearchBar from "@/components/table/SearchBar";
import InventoryTable from "@/components/table/InventoryTable";

import useDebounce from "@/hooks/useDebounce";

export default function DashboardPage() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const debouncedSearch =
    useDebounce(search, 500);

  useEffect(() => {
    fetchData();
  }, [debouncedSearch]);

  const fetchData = async () => {
    const res = await axios.get(
      `/api/inventory?search=${debouncedSearch}`
    );

    setData(res.data.data);
  };

  return (
    <div className="p-6 space-y-6">

      <h1 className="text-3xl font-bold">
        Aura Enterprise Engine
      </h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <InventoryTable data={data} />

    </div>
  );
}
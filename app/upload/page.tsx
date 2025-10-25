"use client";
import { useState } from "react";

export default function UploadPage() {
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [file, setFile] = useState<File | null>(null);

  async function handleUpload(e: any) {
    e.preventDefault();
    if (!file) return alert("Please choose a file first.");

    const bucket = "songs";
    const apiUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/${bucket}/${file.name}`;
    const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    // Upload to Supabase storage
    await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": file.type,
        apikey: apiKey!,
        Authorization: `Bearer ${apiKey}`,
      },
      body: file,
    });

    // Insert metadata into Supabase table
    const restUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/songs`;
    await fetch(restUrl, {
      method: "POST",
      headers: {
        apikey: apiKey!,
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        title,
        artist,
        audio_url: `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${bucket}/${file.name}`,
        cover_url: "/logo.png",
      }),
    });

    alert("Song uploaded successfully!");
    setTitle("");
    setArtist("");
    setFile(null);
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <form onSubmit={handleUpload} className="bg-gray-900 p-6 rounded-xl w-96">
        <h1 className="text-2xl mb-4 font-semibold text-center">
          Upload Song
        </h1>
        <input
          type="text"
          placeholder="Song title"
          className="w-full mb-3 p-2 rounded bg-gray-800"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Artist name"
          className="w-full mb-3 p-2 rounded bg-gray-800"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
        />
        <input
          type="file"
          accept="audio/*"
          className="w-full mb-3 p-2 rounded bg-gray-800"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 w-full p-2 rounded font-semibold"
        >
          Upload
        </button>
      </form>
    </main>
  );
}

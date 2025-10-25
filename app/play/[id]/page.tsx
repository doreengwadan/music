"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function PlaySongPage() {
  const params = useParams();
  const id = params?.id;
  const [song, setSong] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/songs?id=eq.${id}`;
    const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    fetch(url, {
      headers: {
        apikey: apiKey!,
        Authorization: `Bearer ${apiKey}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setSong(data[0]))
      .catch(console.error);
  }, [id]);

  if (!song)
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading song...
      </main>
    );

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <img
        src={song.cover_url}
        alt={song.title}
        className="w-60 h-60 rounded-xl object-cover mb-6"
      />
      <h1 className="text-2xl font-bold">{song.title}</h1>
      <p className="text-gray-400 mb-4">{song.artist}</p>
      <audio controls className="w-full max-w-md">
        <source src={song.audio_url} type="audio/mpeg" />
      </audio>
      <a href="/" className="mt-6 text-blue-400 hover:underline">
        ← Back to Library
      </a>
    </main>
  );
}

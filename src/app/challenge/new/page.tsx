"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BackButton } from "@/components/ui/back-button";
import { Copy, Link2, Swords, Sparkles, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
interface Friend { id: string; username: string; avatarUrl?: string | null }

export default function NewChallengePage() {
  const [rounds, setRounds] = useState(3);
  const [targets, setTargets] = useState(["1000", "2000", "3000", "4000", "5000"]);
  const [maxPlayers, setMaxPlayers] = useState("");
  const [invite, setInvite] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [selectedFriends, setSelectedFriends] = useState<string[]>([]);
  useEffect(() => { fetch("/api/friends").then((response) => response.json()).then((data) => setFriends((data.friends ?? []).map((item: { user: Friend }) => item.user))).catch(() => undefined); }, []);

  const create = async () => {
    setLoading(true); setMessage("");
    const response = await fetch("/api/challenge/custom", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rounds: targets.slice(0, rounds).map(Number), maxPlayers: maxPlayers ? Number(maxPlayers) : undefined, friendIds: selectedFriends }) });
    const data = await response.json();
    if (response.ok) { setInvite(data.inviteUrl); setMessage("Arena created. Your invite is ready to share."); } else setMessage(data.error || "Could not create arena.");
    setLoading(false);
  };

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(invite);
      setMessage("Invite link copied successfully.");
      toast.success("Invite link copied.");
    } catch {
      setMessage("Could not copy the invite link. Please copy it manually.");
      toast.error("Could not copy the invite link.");
    }
  };

  return <main className="mx-auto min-h-screen w-full max-w-3xl px-4 py-6 sm:px-8"><BackButton /><section className="rounded-[2rem] border border-violet-400/20 bg-gradient-to-br from-violet-500/20 via-card to-orange-400/10 p-5 shadow-[0_0_90px_rgba(139,92,246,0.16)] sm:p-9"><div className="mb-8 flex items-start justify-between gap-4"><div><p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-violet-300">Forge a showdown</p><h1 className="text-4xl font-black sm:text-6xl">Create a <span className="text-fire">challenge.</span></h1><p className="mt-3 max-w-xl text-muted-foreground">Set the rules, summon your friends, and build a leaderboard that belongs to this arena.</p></div><Sparkles className="shrink-0 text-yellow-300" /></div><div className="space-y-7"><div><div className="mb-3 flex items-center justify-between"><label className="text-lg font-bold">Rounds</label><span className="rounded-full bg-violet-400 px-3 py-1 text-sm font-black text-slate-950">{rounds} selected</span></div><div className="grid grid-cols-5 gap-2">{[1,2,3,4,5].map((value) => <button key={value} type="button" onClick={() => setRounds(value)} className={`rounded-2xl border p-3 text-xl font-black transition sm:p-4 ${rounds === value ? "border-violet-200 bg-violet-400 text-slate-950 shadow-[0_0_28px_rgba(167,139,250,0.5)]" : "border-border/60 bg-background/40 text-muted-foreground hover:border-violet-300/60"}`}>{value}<span className="block text-[10px] uppercase tracking-wider">{value === 1 ? "round" : "rounds"}</span></button>)}</div></div><div className="rounded-2xl border border-orange-300/20 bg-orange-300/5 p-4"><p className="mb-3 flex items-center gap-2 font-bold text-orange-200"><Swords size={18} /> Target sequence</p><div className="grid gap-3 sm:grid-cols-2">{targets.slice(0, rounds).map((target, index) => <label key={index} className="text-sm font-semibold">Round {index + 1} target<input className="mt-2 w-full rounded-xl border border-border/60 bg-background/70 p-3 text-lg font-bold" type="number" min={100} max={10000} value={target} onChange={(event) => setTargets((current) => current.map((item, itemIndex) => itemIndex === index ? event.target.value : item))} /></label>)}</div></div>  <label className="block text-sm font-semibold">Maximum players <span className="font-normal text-muted-foreground">(leave empty for unlimited)</span><input className="mt-2 w-full rounded-xl border border-border/60 bg-background/60 p-3" type="number" min={2} placeholder="Unlimited" value={maxPlayers} onChange={(event) => setMaxPlayers(event.target.value)} /></label><div className="rounded-2xl border border-violet-300/20 bg-violet-300/5 p-4"><p className="mb-3 flex items-center gap-2 font-bold text-violet-200"><UserPlus size={18} /> Invite friends directly</p>{friends.length === 0 ? <p className="text-sm text-muted-foreground">Add friends first, or share the invite link.</p> : <div className="grid gap-2 sm:grid-cols-2">{friends.map((friend) => <label key={friend.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${selectedFriends.includes(friend.id) ? "border-violet-300 bg-violet-300/20" : "border-border/60"}`}><input type="checkbox" checked={selectedFriends.includes(friend.id)} onChange={() => setSelectedFriends((current) => current.includes(friend.id) ? current.filter((id) => id !== friend.id) : [...current, friend.id])} /><span>@{friend.username}</span></label>)}</div>}<p className="mt-2 text-xs text-muted-foreground">{selectedFriends.length} friend{selectedFriends.length === 1 ? "" : "s"} selected</p></div>  <button 
    onClick={() => void create()} 
    disabled={loading || Boolean(invite)} 
    className="w-full h-14 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-400 via-fuchsia-300 to-orange-300 p-4 text-lg font-black text-slate-950 shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
  >
    {invite ? "Arena created" : loading ? <><Spinner className="h-5 w-5" /> Forging arena...</> : "Create my showdown"}
  </button>{invite && <div className="space-y-3 rounded-2xl border border-emerald-300/30 bg-emerald-300/10 p-4"><p className="flex items-center gap-2 font-bold text-emerald-200"><Link2 size={18} /> Invite ready</p><p className="break-all rounded-xl bg-background/60 p-3 text-sm">{invite}</p><div className="grid gap-2 sm:grid-cols-2"><button onClick={() => void copyInvite()} className="flex items-center justify-center gap-2 rounded-xl border p-3 font-bold"><Copy size={16} /> Copy invite</button><Link href={`/challenge/${invite.split("/").pop()}`} className="rounded-xl bg-emerald-300 p-3 text-center font-bold text-slate-950">Enter arena</Link></div><Link href="/challenge/history" className="block text-center text-sm text-emerald-200 hover:underline">View challenge history and leaderboard</Link></div>}{message && !invite && <p className="rounded-xl border border-orange-300/30 bg-orange-300/10 p-3 text-sm">{message}</p>}</div></section></main>;
}

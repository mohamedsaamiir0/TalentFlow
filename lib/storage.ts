"use client";
import { Candidate } from "./types";
import { candidates as seed } from "./data";
const KEY="talentflow_candidates";
export const getCandidates=():Candidate[]=>{ if(typeof window==="undefined") return seed; const x=localStorage.getItem(KEY); return x?JSON.parse(x):seed; };
export const saveCandidates=(items:Candidate[])=>{ localStorage.setItem(KEY,JSON.stringify(items)); };
export const resetCandidates=()=>{ localStorage.removeItem(KEY); };

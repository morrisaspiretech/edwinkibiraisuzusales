import { NextResponse } from "next/server";
import { getSyncedGoogleReviews } from "@/lib/google-reviews";

export const revalidate = 3600;

export async function GET() {
  const data = await getSyncedGoogleReviews();
  return NextResponse.json(data);
}

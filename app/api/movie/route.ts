import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { imdbId } = await req.json();

    if (!imdbId) {
      return NextResponse.json({ error: "IMDb ID is required" });
    }

    // 🔥 PUT YOUR REAL API KEY HERE
    const apiKey = "59d6b92c";

    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbId}`
    );

    const data = await res.json();

    if (data.Response === "False") {
      return NextResponse.json({ error: data.Error });
    }

    const rating = parseFloat(data.imdbRating);

    let sentiment = "Mixed";
    if (rating >= 7) sentiment = "Positive";
    else if (rating < 5) sentiment = "Negative";

    const aiSummary = `The movie "${data.Title}" released in ${data.Year} has an IMDb rating of ${data.imdbRating}. Overall audience sentiment appears ${sentiment}.`;

    return NextResponse.json({
      Title: data.Title,
      Poster: data.Poster,
      Cast: data.Actors,
      Year: data.Year,
      Rating: data.imdbRating,
      Plot: data.Plot,
      aiSummary,
      sentiment,
    });

  } catch (error) {
    return NextResponse.json({ error: "Something went wrong" });
  }
}
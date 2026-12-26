"use client";

import GitHubCalendar from "react-github-calendar";

const LEVELS = ["#E6DCC6", "#FBDCAC", "#F9BF72", "#F7931A", "#B2650A"];

export function GithubContributions() {
  return (
    <GitHubCalendar
      username="oogunjob"
      colorScheme="light"
      theme={{ light: LEVELS }}
      fontSize={13}
      blockSize={13}
      blockMargin={4}
      blockRadius={0}
    />
  );
}

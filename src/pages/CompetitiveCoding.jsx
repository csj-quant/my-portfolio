import SectionHeader from "../components/SectionHeader";

export default function CompetitiveCoding() {
  return (
    <div className="page-container">
      <SectionHeader title="Competitive Coding" subtitle="Codeforces • AtCoder • LeetCode" />

      <div className="cp-section">
        <h3>Platforms</h3>
        <ul>
          <li>Codeforces — aiming for Candidate Master</li>
          <li>AtCoder — aiming for Yellow</li>
          <li>LeetCode — algorithmic problem solving</li>
          <li>ICPC regionalist</li>
        </ul>

        <h3>CP Template (C++)</h3>
        <pre className="cp-snippet">
{`#pragma GCC optimize("O3,unroll-loops")
#include <bits/stdc++.h>
using namespace std;`}
        </pre>
      </div>
    </div>
  );
}

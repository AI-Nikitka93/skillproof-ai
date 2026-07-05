import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Trophy, Clock, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Dashboard - SkillProof AI",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email as string },
    include: {
      proofPacks: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!user) {
    redirect("/");
  }

  const packs = user.proofPacks;

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Welcome back, {session.user.name || "Hacker"}!</h1>
        <p style={{ color: '#9ca3af' }}>Manage your generated hackathon ProofPacks below.</p>
      </header>

      {packs.length === 0 ? (
        <div className="workspace-panel" style={{ textAlign: 'center', padding: '3rem' }}>
          <Trophy size={48} style={{ margin: '0 auto 1rem', color: '#17745d' }} />
          <h3>No ProofPacks yet</h3>
          <p style={{ color: '#9ca3af', marginBottom: '1.5rem' }}>You haven&apos;t generated any submissions.</p>
          <Link href="/" className="primary-button" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            Go to Generator <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="track-strategy-list">
          {packs.map((pack) => (
            <article key={pack.id} style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#f3f4f6' }}>{pack.goal}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af', fontSize: '0.875rem', marginTop: '0.5rem' }}>
                    <Clock size={14} />
                    <span>{new Date(pack.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <Link href={`/pack/${pack.id}`} style={{ padding: '0.5rem 1rem', background: '#263432', color: '#4ade80', borderRadius: '4px', textDecoration: 'none', fontSize: '0.875rem' }}>
                  View Pack
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

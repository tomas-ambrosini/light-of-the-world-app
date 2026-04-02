import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import WaiverSignaturePad from "@/components/portal/WaiverSignaturePad";
import { redirect } from "next/navigation";

export default async function WaiverPortal() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user || session.user.role !== "PARENT") {
    redirect("/dashboard");
  }

  // MVP Family Linker: Auto-detect youth by identical last name.
  const linkedYouth = await prisma.user.findMany({
    where: { 
      role: "YOUTH",
      last_name: session.user.last_name
    },
    include: {
      waivers_owned: {
        where: { status: "VALID" },
        include: { parent: true },
        orderBy: { signed_at: 'desc' },
        take: 1
      }
    }
  });

  return (
    <div>
      <h2 style={{fontSize: '2.5rem', marginBottom: '8px', color: 'var(--color-primary-dark)'}}>My Family Waivers</h2>
      <p style={{color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '1.1rem'}}>
        Digitally sign the annual Global Liability waiver for your children so they can attend events worry-free.
      </p>

      {linkedYouth.length === 0 ? (
        <div style={{padding: '24px', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-md)'}}>
          <p>No youth found matching your Last Name ({session.user.last_name}). Please contact your Ministry Admin to link your family.</p>
        </div>
      ) : (
        <div style={{display: 'flex', flexDirection: 'column', gap: '24px'}}>
          {linkedYouth.map(youth => {
            const hasValidWaiver = youth.waivers_owned.length > 0;
            
            return (
              <div key={youth.id} style={{backgroundColor: 'var(--color-surface)', padding: '24px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-subtle)'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px'}}>
                  <h3 style={{fontSize: '1.8rem', color: 'var(--color-primary-dark)'}}>{youth.first_name} {youth.last_name}</h3>
                  <div style={{
                    padding: '8px 16px', 
                    borderRadius: '4px', 
                    fontSize: '0.9rem', 
                    fontWeight: 'bold',
                    backgroundColor: hasValidWaiver ? '#d1fae5' : '#fee2e2',
                    color: hasValidWaiver ? '#065f46' : '#991b1b'
                  }}>
                    {hasValidWaiver ? "✅ COMPLIANT" : "❌ ACTION REQUIRED"}
                  </div>
                </div>

                {!hasValidWaiver ? (
                  <WaiverSignaturePad youthId={youth.id} youthName={`${youth.first_name} ${youth.last_name}`} />
                ) : (
                  <p style={{color: 'var(--color-text-muted)', fontSize: '0.9rem'}}>Waiver securely signed on <strong>{new Date(youth.waivers_owned[0].signed_at).toLocaleDateString()}</strong> by <strong>{youth.waivers_owned[0].parent.first_name}</strong>. Valid through {new Date(youth.waivers_owned[0].expires_at).toLocaleDateString()}.</p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  );
}

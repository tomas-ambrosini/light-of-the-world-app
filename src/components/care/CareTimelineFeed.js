"use client";
import React, { useState } from 'react';
import { deleteCareNote, editCareNote } from '@/app/actions/care';
import { useRouter } from 'next/navigation';

export default function CareTimelineFeed({ initialNotes, currentUser, youthRoster }) {
  const router = useRouter();
  const [filterUserId, setFilterUserId] = useState("ALL");
  const [editingId, setEditingId] = useState(null);
  const [editPayload, setEditPayload] = useState({ note_text: "", note_category: "", requires_admin_attention: false });
  const isAdmin = currentUser.role === "ADMIN" || currentUser.role === "SUPER_ADMIN";

  const displayedNotes = filterUserId === "ALL" 
    ? initialNotes 
    : initialNotes.filter(n => n.user_id === filterUserId);

  const handleDelete = async (id) => {
    if (confirm("Permanently delete this pastoral record?")) {
      await deleteCareNote(id);
      router.refresh();
    }
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditPayload({
      note_text: note.note_text,
      note_category: note.note_category,
      requires_admin_attention: note.requires_admin_attention
    });
  };

  const saveEdit = async () => {
    await editCareNote(editingId, editPayload);
    setEditingId(null);
    router.refresh();
  };

  return (
    <div>
      <div style={styles.filterBar}>
        <label style={{ fontWeight: 'bold', color: 'var(--color-primary-dark)' }}>Chronological Youth Filter:</label>
        <select value={filterUserId} onChange={e => setFilterUserId(e.target.value)} style={styles.select}>
          <option value="ALL">Show Entire Accessible Feed</option>
          {youthRoster.map(y => (
            <option key={y.id} value={y.id}>{y.first_name} {y.last_name}</option>
          ))}
        </select>
      </div>

      <div style={{display: 'flex', flexDirection: 'column', gap: '16px'}}>
        {displayedNotes.length === 0 ? (
          <div className="card" style={{padding: '32px', textAlign: 'center'}}>
            <p style={{color: 'var(--color-text-muted)'}}>No accessible records exist for this filter.</p>
          </div>
        ) : (
          displayedNotes.map(note => {
            const canEdit = isAdmin || currentUser.id === note.author_id;
            const isEditingThis = editingId === note.id;

            return (
              <div key={note.id} className="card" style={{ borderLeftWidth: '4px', borderLeftColor: note.requires_admin_attention ? '#ef4444' : 'var(--color-primary)' }}>
                <div style={styles.noteHeader}>
                  <div>
                    <h3 style={{fontSize: '1.3rem', color: 'var(--color-text-main)'}}>{note.subject.first_name} {note.subject.last_name}</h3>
                    <p style={{fontSize: '0.85rem', color: 'var(--color-text-muted)', fontFamily: 'monospace'}}>
                      Logged by {note.author.first_name} on {new Date(note.created_at).toLocaleDateString()}
                      {note.is_edited && <span style={{marginLeft: '8px', color: 'var(--color-secondary)', fontWeight: 'bold'}}>(Edited)</span>}
                    </p>
                  </div>
                  <div style={styles.badgeGroup}>
                    <span style={styles.categoryBadge}>{note.note_category.replace(/_/g, ' ')}</span>
                    {note.requires_admin_attention && <span style={styles.adminBadge}>ADMIN ATTENTION</span>}
                  </div>
                </div>
                
                {isEditingThis ? (
                  <div style={{marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px'}}>
                    <select 
                      value={editPayload.note_category} 
                      onChange={e => setEditPayload({...editPayload, note_category: e.target.value})}
                      style={styles.select}
                    >
                      <option value="GENERAL">General Mentorship</option>
                      <option value="PRAYER_REQUEST">Prayer Request</option>
                      <option value="PASTORAL_FOLLOW_UP">Pastoral Follow-Up</option>
                      <option value="BEHAVIORAL">Behavioral</option>
                      <option value="FAMILY_CONTEXT">Family Context</option>
                    </select>
                    
                    <textarea 
                      value={editPayload.note_text} 
                      onChange={e => setEditPayload({...editPayload, note_text: e.target.value})}
                      style={{...styles.select, minHeight: '100px'}}
                    />

                    <label style={{display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', color: '#ef4444'}}>
                      <input 
                        type="checkbox" 
                        checked={editPayload.requires_admin_attention} 
                        onChange={e => setEditPayload({...editPayload, requires_admin_attention: e.target.checked})} 
                      />
                      Flags requires urgent Core Admin attention
                    </label>
                    
                    <div style={{display: 'flex', gap: '8px', marginTop: '8px'}}>
                      <button onClick={saveEdit} className="btn btn-primary">Save Overwrite</button>
                      <button onClick={() => setEditingId(null)} className="btn btn-secondary">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div style={{display: 'flex', flexDirection: 'column'}}>
                    <div style={styles.noteBody}>{note.note_text}</div>
                    {canEdit && (
                      <div style={{display: 'flex', gap: '12px', marginTop: '16px', borderTop: '1px dashed var(--color-border)', paddingTop: '12px'}}>
                        <button onClick={() => startEdit(note)} style={styles.textBtn}>✎ Edit Note</button>
                        <button onClick={() => handleDelete(note.id)} style={{...styles.textBtn, color: '#ef4444'}}>✕ Delete</button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

const styles = {
  filterBar: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px', backgroundColor: 'var(--color-surface)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' },
  select: { padding: '8px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'var(--font-body)', outline: 'none' },
  noteHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' },
  badgeGroup: { display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' },
  categoryBadge: { fontSize: '0.75rem', fontWeight: 'bold', padding: '4px 12px', borderRadius: '50px', backgroundColor: 'var(--color-bg)', color: 'var(--color-text-main)', border: '1px solid var(--color-border)' },
  adminBadge: { fontSize: '0.75rem', fontWeight: 'bold', padding: '4px 12px', borderRadius: '50px', backgroundColor: '#ef4444', color: '#fff' },
  noteBody: { fontSize: '1rem', color: 'var(--color-text-main)', whiteSpace: 'pre-wrap', lineHeight: '1.6' },
  textBtn: { border: 'none', background: 'transparent', color: 'var(--color-primary)', fontWeight: 'bold', fontSize: '0.85rem', cursor: 'pointer', padding: 0 }
};

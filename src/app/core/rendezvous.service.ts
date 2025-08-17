import { Injectable, inject } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, doc, updateDoc, arrayUnion, serverTimestamp, query, orderBy } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { RendezVous } from '../rendezvous/models/rendezvous.model';

@Injectable({ providedIn: 'root' })
export class RendezVousService {
  private db = inject(Firestore);
  private coll = collection(this.db, 'rendezvous');

  create(rdv: RendezVous) {
    return addDoc(this.coll, { ...rdv, createdAt: serverTimestamp() });
  }

  getAll(): Observable<RendezVous[]> {
    const q = query(this.coll, orderBy('date', 'asc'));
    return collectionData(q, { idField: 'id' }) as Observable<RendezVous[]>;
  }

  join(rdvId: string, userId: string) {
    const ref = doc(this.db, `rendezvous/${rdvId}`);
    return updateDoc(ref, { participants: arrayUnion(userId) });
  }
}

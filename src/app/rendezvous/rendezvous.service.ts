import { Injectable } from '@angular/core';
import { Firestore, collectionData, collection, addDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RendezVousService {
  constructor(private firestore: Firestore) {}

  getAll(): Observable<any[]> {
    const col = collection(this.firestore, 'rendezvous');
    return collectionData(col, { idField: 'id' });
  }

  create(data: any) {
    const col = collection(this.firestore, 'rendezvous');
    return addDoc(col, data);
  }
}

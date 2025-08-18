import {StatusEnum} from "../rendezvous/models/rendezvous.model";

export class Utils {

    formatTime(date: Date): string {
        return new Date(date).toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    formatDate(date: Date): string {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const rdvDate = new Date(date);

        if (this.isSameDay(rdvDate, today)) {
            return "Aujourd'hui";
        } else if (this.isSameDay(rdvDate, tomorrow)) {
            return "Demain";
        } else {
            return rdvDate.toLocaleDateString('fr-FR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long'
            });
        }
    }

    private isSameDay(date1: Date, date2: Date): boolean {
        return date1.toDateString() === date2.toDateString();
    }

    getStatusLabel(status: StatusEnum): string {
        switch (status) {
            case StatusEnum.CONFIRME:
                return 'Confirmé';
            case StatusEnum.EN_ATTENTE:
                return 'En attente';
            case StatusEnum.ANNULE:
                return 'Annulé';
            default:
                return 'Inconnu';
        }
    }

    getStatusClass(status: StatusEnum): string {
        switch (status) {
            case StatusEnum.CONFIRME:
                return 'status-confirmed';
            case StatusEnum.EN_ATTENTE:
                return 'status-pending';
            case StatusEnum.ANNULE:
                return 'status-cancelled';
            default:
                return '';
        }
    }
}
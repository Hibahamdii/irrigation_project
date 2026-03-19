import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { LucideAngularModule, Bot, Send, User, X } from 'lucide-angular';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const suggestions: Record<string, string[]> = {
  warning: [
    "Comment augmenter l'humidité du sol ?",
    "Quel est le meilleur moment pour irriguer ?",
    "Comment vérifier le capteur d'humidité ?",
  ],
  critical: [
    "Comment protéger les cultures de la chaleur ?",
    "Faut-il irriguer immédiatement ?",
    "Quelles mesures d'urgence prendre ?",
  ],
  info: [
    "Quelle quantité d'eau recommander ?",
    "Comment optimiser l'irrigation ?",
    "Quel programme d'irrigation adopter ?",
  ],
};

@Component({
  selector: 'app-alert-ai-chat-dialog',
  standalone: true,
  imports: [FormsModule, NgClass, LucideAngularModule],
  templateUrl: './alert-ai-chat-dialog.component.html',
})
export class AlertAIChatDialogComponent implements OnChanges {
  @Input() open = false;
  @Input() alertMessage = '';
  @Input() parcelle = '';
  @Input() type = '';
  @Output() openChange = new EventEmitter<boolean>();

  readonly BotIcon = Bot;
  readonly SendIcon = Send;
  readonly UserIcon = User;
  readonly XIcon = X;

  messages: ChatMessage[] = [];
  input = '';

  get currentSuggestions(): string[] {
    return suggestions[this.type] || suggestions['info'];
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open']?.currentValue === true && changes['open']?.previousValue === false) {
      this.messages = [{
        role: 'assistant',
        content: `Bonjour ! Je suis votre assistant agricole IA. Je vois une alerte sur ${this.parcelle} : "${this.alertMessage}". Comment puis-je vous aider ?`,
      }];
      this.input = '';
    }
  }

  close(): void {
    this.openChange.emit(false);
  }

  handleSend(text?: string): void {
    const msg = text || this.input;
    if (!msg.trim()) return;
    this.messages = [...this.messages, { role: 'user', content: msg }];
    const response = this.getAIResponse(msg);
    setTimeout(() => {
      this.messages = [...this.messages, { role: 'assistant', content: response }];
    }, 600);
    this.input = '';
  }

  private getAIResponse(question: string): string {
    const q = question.toLowerCase();
    const a = this.alertMessage.toLowerCase();
    if (q.includes('humidité') || a.includes('humidité')) {
      return `Pour ${this.parcelle}, je recommande d'augmenter la fréquence d'irrigation à 2 fois par jour pendant les heures fraîches (6h-8h et 18h-20h). Utilisez un paillage organique pour retenir l'humidité du sol. Vérifiez également que le système de goutte-à-goutte fonctionne correctement.`;
    }
    if (q.includes('température') || q.includes('chaleur') || a.includes('température')) {
      return `La température élevée sur ${this.parcelle} nécessite des mesures urgentes : installez des filets d'ombrage (30-40%), augmentez l'irrigation tôt le matin, et évitez tout travail du sol pendant les heures chaudes. Envisagez une brumisation si disponible.`;
    }
    if (q.includes('irrigation') || a.includes('irrigation')) {
      return `Pour ${this.parcelle}, je conseille un programme d'irrigation adapté : 30 min matin et 20 min soir en période chaude. Surveillez l'humidité du sol avec les capteurs et ajustez selon les besoins.`;
    }
    return `Concernant "${this.alertMessage}" sur ${this.parcelle} : je vous recommande de surveiller de près les paramètres environnementaux et d'ajuster vos pratiques agricoles en conséquence.`;
  }
}

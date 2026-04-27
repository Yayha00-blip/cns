// WebSocket pour alertes push (ex: avec Socket.io côté serveur)
export class AlertService {
  constructor(url = 'wss://cns-maroc.ma/ws') {
    this.ws = new WebSocket(url);
    this.listeners = [];
    this.ws.onmessage = (e) => {
      const alert = JSON.parse(e.data);
      this.listeners.forEach(fn => fn(alert));
    };
  }
  onAlert(fn) { this.listeners.push(fn); }
}
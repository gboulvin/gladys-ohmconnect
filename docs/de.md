# OhmConnect

Zeigt in Gladys, ob eine **OhmHour** (Demand-Response-Ereignis) von [OhmConnect](https://www.ohmconnect.com) aktiv ist. Der Dienst ist in den USA verfügbar und wird über die Cloud genutzt.

## Installation

1. Öffne in Gladys **Integrationen** und dann den Store für externe Integrationen.
2. Suche **OhmConnect** und klicke auf **Installieren**.
3. Warte, bis der Container startet: Die Integration erscheint in der Liste.

## Konfiguration

Öffne den Tab **Konfiguration** und gib deine **OhmConnect-ID** ein (in den Einstellungen deines OhmConnect-Kontos, im OhmHour-Prüflink, wie in der [Home-Assistant-Dokumentation](https://www.home-assistant.io/integrations/ohmconnect/)). Das Aktualisierungsintervall ist änderbar (standardmäßig 5 Minuten, mindestens 1 Minute). **Verbindung testen** prüft die ID.

## Verwendung

Das Gerät **OhmHour** hat ein schreibgeschütztes Merkmal: 1 während einer OhmHour, sonst 0. Füge es einem Dashboard hinzu oder nutze es in Szenen.

## Szenen und Dashboards

- **Auslöser**: _OhmHour gestartet_ und _OhmHour beendet_, mit der Zeit als Variable.
- **Aktion**: _OhmHour jetzt prüfen_ liest OhmConnect und gibt zurück, ob eine OhmHour aktiv ist (`active`).
- **Widget**: _OhmHour-Status_ zeigt die Live-Anzeige und eine Aktualisieren-Schaltfläche.

## Hilfe

Eine Frage oder ein Problem? Frage im [Gladys-Community-Forum](https://community.gladysassistant.com) oder eröffne ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-ohmconnect/issues).

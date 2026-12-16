# OhmConnect

Shows in Gladys whether an [OhmConnect](https://www.ohmconnect.com) **OhmHour** (demand response event) is active. The service is available in the United States and reached through the cloud.

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **OhmConnect** and click **Install**.
3. Wait for the container to start: the integration appears in the list.

## Configuration

Open the **Configuration** tab and enter your **OhmConnect ID** (find it in your OhmConnect account settings, in the OhmHour verification link, as in the [Home Assistant documentation](https://www.home-assistant.io/integrations/ohmconnect/)). You can change the refresh interval (5 minutes by default, 1 minute minimum). Use **Test the connection** to check the ID.

## Usage

The **OhmHour** device has one read-only feature, 1 while an OhmHour is active and 0 otherwise. Add it to a dashboard or use it in your scenes.

## Scenes and dashboards

- **Triggers**: _OhmHour started_ and _OhmHour ended_, with the time as a variable.
- **Action**: _Check OhmHour now_ reads OhmConnect and returns whether an OhmHour is active (`active`).
- **Widget**: _OhmHour status_ shows the live indicator and a refresh button.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-ohmconnect/issues).

# Swipe Together

An add-on for RealFin on Android TV. Can't agree on a film? The TV shows a code. Everyone scans it, swipes through the same films on their own phone, and the first film you all like comes up on the TV.

<p>
  <img src="pictures/swipe.jpg" width="24%" alt="A film to swipe on">
  <img src="pictures/like.jpg" width="24%" alt="Swiping right on a film">
  <img src="pictures/match.jpg" width="24%" alt="A film you both like">
  <img src="pictures/list.jpg" width="24%" alt="The films you both like">
</p>

- The films come from your own libraries, or from one library you pick: ones you haven't watched, rated 6 or higher.
- Swipe right on a film you'd watch, left on one you wouldn't. Tap a film to read what it is about.
- Two phones or a whole sofa: up to eight can join.
- The heart at the top keeps the films you all liked. On the TV you can open any of them, or start a new round.
- No account, and nothing to install on the phones.
- In English, French, German, Hindi, Italian, Portuguese and Spanish.

## Install

1. In RealFin, open Settings > Add-ons > Get More Add-ons > Add from a Link.
2. Type `iamSlokker/swipe`.
3. Allow what it asks for, then open the Swipe Together tab.

Updates arrive by themselves.

## Good to know

- RealFin asks to let the add-on see your library and connect to three sites. [ntfy.sh](https://ntfy.sh) and [ppng.io](https://ppng.io) are free public relays that pass the messages between the TV and the phones, and api.qrserver.com draws the code.
- Only film details and which films were liked pass through them. No names and no accounts.
- The free relay lets one home send about 250 messages a day. That is enough for roughly twenty rounds. When they are used up, the TV says when it works again.
- The page the phones open is in this repository too. It does nothing on its own: it needs the code from the TV.
- Posters on the phones come from [Metahub](https://images.metahub.space).
- The font is Inter, under the SIL Open Font License ([font/Inter-LICENSE.txt](font/Inter-LICENSE.txt)).

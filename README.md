# Aces

## Developers

- Adam Winter
- Noah Gelinas
- Rida Chaarani
- Mitchell Perusse
- Danny Hoang

## Description

Aces is a gambling website made using react JS, with it we aim to help recovering
gambling addicts by giving them an outlet to gamble without using real money.

The final website will include several games such as: Solitaire, Blackjack, Roulette and many more!

Users will be able to see leaderboards, chat with others they're playing games with, and even open lootboxes 
for different kinds of rewards.

![Image of the home page](./media/home.png)

## Tech Stack

- React JS
- Node JS
- Express
- MongoDB
- Microsoft Azure for deployment

## Running the project

1. clone the repo
2. npm run build in the root

### to simulate production

1. `cd server && npm run dev`
2. `cd client %% npm run preview`

### for development

1. `cd server && npm run dev`
2. `cd client %% npm run dev`

## Azure URL

[Aces on azure - Production](http://ace-hnasfuhthbckf9at.canadacentral-01.azurewebsites.net)  
[Aces on azure - Development](https://dev-ace-fnbjdydef8fwhmb9.canadacentral-01.azurewebsites.net/)
[Aces on render - Production](https://aces-bnbc.onrender.com/)
## References

### Media
We use https://www.me.uk/cards/ for our svg deck  
Our admin pages uses:
- [Wikimedia commons people icons](https://commons.wikimedia.org/wiki/File:Icon_Mans.svg)
- [Wikimedia commons system monitor](https://commons.wikimedia.org/wiki/File:Arcticons-white_simple_system_monitor.svg)

### Libraries
We use [react-i19next](https://www.npmjs.com/package/react-i18next) for translations 
We use [MUI](https://mui.com/?srsltid=AfmBOorueEGSJBs66kwtKvXlq-2yd9MbG3DPosUJpi-HTYcMXCOFpHIX)For UI styling for certain pages
We use [React Router](https://reactrouter.com) to handle navigation between pages  
We use [Shuffle](https://github.com/troygoode/node-shuffle/) to handle shuffling the card decks  
We use [Pragmatic drag and drop](https://atlassian.design/components/pragmatic-drag-and-drop/about) for drag and drop features like moving the cards in solitaire  
We use [Google OAuth2](https://github.com/MomenSherif/react-oauth) to handle user sign ins and authentication  
We use [React-custom-roulette](https://www.npmjs.com/package/react-custom-roulette) for our roulette wheel game  
We use [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) for the confetti effect in the slots game  
We use [Lodash](https://www.npmjs.com/package/lodash) for some utilities  
we use [socket io](https://www.npmjs.com/package/socket.io) & [socket io client](https://www.npmjs.com/package/socket.io-client) for our websockets  
We use [Chakra ui](https://www.npmjs.com/package/@chakra-ui/react) for our chat components  
We use [slots](https://github.com/chgasparoto/react-slot-machine) to spin the slot machine, the current slot machine is a scaled and edited version of this
We use [lucide](https://lucide.dev/guide/packages/lucide-react) to display a back button icon 
We use [React Paginate](https://www.npmjs.com/package/react-paginate) to handle pagination in the admin UI
We use [lootbox](https://www.npmjs.com/package/react-roulette-pro) to display a lootbox type spinner mechanic.

### APIs

We use [ui avatars](https://ui-avatars.com/) to auto generate profile pictures using user names in the admin ui if one isnt set

## Dev Deployment choices
We decided to use azure for our dev deployment. We also decided to create a dev branch which will pull from staging and deploy when we want to test our deployment before deploying for production. \
We decided in the end not to do that. \
Now:
- **DEV**: To deploy in our dev deployment, create a tag from **YOUR FEATURE BRANCH** called ``dev-<your choice>``. EX. `dev-v1.0.0.0`
- **PRODUCTION**: To deploy in our production deployment, create a tag from **STAGING** called ``prod-<your choice>``. EX. `prod-v1.0.0.0`

## Health Check choices

We decided to go with [betteruptime](https://betterstack.com/uptime). It's an all-in-one monitoring solution. It has uptime monitoring, incident management and alerting. We were going to go with StatusCake because of it's advanced performance check, however the simple UI setup of betterUptime made us pivot.

## Champion features

mitchell: performance improvements

danny: translation, Global message when someone wins an item in a lootbox

noah: light mode dark mode, server coverage

adam: Setup user roles, protect api endpoints and add an admin UI

rida: mobile css

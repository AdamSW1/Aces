# Proposal


## Identification
1. Rida Chaarani
2. Noah Gelinas
3. Danny Hoang
4. Mitchell Perusse
5. Adam Winter

Software Company name: **Gold Chip Inc.** \
Project Name: **Ace's** \
Internal code name: **Sirloin** 

## Project Summary
Our project will be an online casino with fake money. 
### Datasets
- [Nike shoes sales](https://www.kaggle.com/datasets/ulrikthygepedersen/nike-shoes-sales)
- [Watches](https://www.kaggle.com/datasets/anas123siddiqui/watches-of-all-ranges)
- Gift Cards - Custom made

### Unique
- We provide an outlet for addicts to gamble without losing anything. Safe gambling
- We have stats that shows that the house always wins (win/loss %, leaderboard, etc)
- We have lootboxes. No casino have lootboxes
- We appeal to recovering addicts

### Personas
---
Persona description: Gambler \
Name: Axel \
Importance of users corresponding to this profile: **Very important!** 90% \
Broad goal: Feed their addiction without wasting real money \

How the software satisfies the needs of this user profile:  

##### User Stories
- As a gambling addict, I want to get the thrill of gambling without risking anything \
*We will use fake money*

- As a gambling addict, I want to see which games I am best at before going to the casino \
*We will show the stats of the player for each game*
---
Persona description: Gamer \
Name: Danny \
Importance of users corresponding to this profile: **Not as important** 10% \
Broad goal: Play casino games without consequences\

How the software satisfies the needs of this user profile:  

##### User Stories
- As a gamer, I want to play casino games without the money part \
*We will serve many games that you can play with fake money*

- As a gamer, I like the idea of winning big prizes but I don't want to use real money
*Our site provides a range of lootboxes with different prizes with varying prices that you can buy with fake money*
---
Persona Description: Admin \
Name: Rida \
Importance of users corresponding to this profile: **lower population** 1-2% \
Broad goal: Provide a safe environment for gambling, ensure there are no issues

How the software satisfies the needs of this user profile:  

##### User Stories
-As an admin, i will ensure that everyone is playing fair and no one winning a suspicious amount
*this is gonna be by giving admins access to see how much money each user has, hours played, etc...*

-As an admin, i want to be able to know specific game information and user information.
*Our site will provide admins access to data only they can see which will show which games have the highest win percentage, etc...*


### Mocking

#### Main UI
![MainUI](image.png) \
- Profile picture on the top left brings you to your profile page
- Lootbox icon in the top right brings you to the lootbox page
- Clicking any of the games will bring you to that specific game
- Leaderboard will show the sites biggest loser

#### Game UI
![GameUI](image-1.png) \
Games: 
- Uno: 
    - First place - + x2
    - Second place - + x0.5
    - Third place - Nothing
    - Fourth place - Nothing
    - If a bot wins: House wins everything
- Solitaire:
    - Vegas Solitaire uses a standard 52 card deck 1 time for 1 Card draw
    - Twenty eight Cards will be dealt to the Tableau in 7 columns, with the number of cards increasing from 1 to 7 from left to right. 
    - All cards are facing down except the top card which will be facing up.
    - win game: Foundation is full
    - lose: the stock is reset 3 times or there aren't any possible moves
- Roulette:
    - The first step is to place your bets. You can place your chips on the numbers or color of your choice. There are several different types of bets you can make in roulette. The most straightforward bet is a straight-up bet, where you bet on a single number. You can also bet on a group of numbers, like the first 12, second 12, or third 12. You can also bet on odd or even numbers or red or black.

    - Secondly, the dealer the dealer will spin the wheel and drop the ball. The ball will eventually land on one of the numbered slots on the wheel. If the ball lands on a number or color that you bet on, you win.

    - Finally, once the ball has landed, the dealer will announce the winning number and pay out any winnings! If you lose, the dealer will collect your chips.

- Blackjack
- Slots machine

- The leaderboard of the page will show the top money of the specific game


### Lootbox UI
![LootBox](image-2.png)
- You will be able to choose a lootbox
- When a lootbox is chosen, it will show the loot available on the side
- You will be able to open the lootboxes which will scroll randomly to choose an item

### Profile page
![ProfilePage](image-3.png)
- You will be able to see you profile image, username and amount of money
- You will see all the items you won in the inventory and sell them
- You will be able to see all the transaction you've done in the past
- You will be able to see the your stats. (Total hour, money earned, top games played, etc.)

![Cover of the Serious Traffic Game](/images/projects/road-safety-game/cover.jpg)

## Problem

Children often struggle to notice traffic dangers or make safe decisions when crossing the street, which puts them at real risk. Incidents like a 2021 video of a young girl running into the road remind us how quickly these situations can turn dangerous.

To address this, I created a 3D serious game that gives kids a safe space to learn and practice proper traffic behavior. The goal is to help them spot hazards, choose safer routes, and respond calmly instead of impulsively, ultimately improving their real-world pedestrian safety.

## Game design and evaluation logic

Using Unreal Engine 5 and Blueprints, I designed an interactive training experience with two core scenarios, Donut and Ball, each focused on hazard perception and safe decision-making in a different traffic context.

The game includes a scoring system that tracks correct and incorrect behaviors in real time. Safe actions increase the score, while risky behaviors reduce it. This immediate feedback helps children understand which choices keep them safe and which ones put them at risk.

### Donut scenario

The child needs to cross the street to reach a donut shop. The main goal is to encourage safe, deliberate behavior before and during crossing.

**Positive behaviors (score increases):**

- Looking left and right before crossing, and again in the middle of the street
- Using the crosswalk
- Choosing a safe character (no headphones, bright clothing for visibility)
- Crossing only when the pedestrian light turns green
- Following the safe path marked by coins along the way

**Negative behaviors (score decreases):**

- Standing or walking on the edge or in the middle of the street
- Attempting to cross during a red light
- Running across the street recklessly

### Ball scenario

A ball rolls into the road and the player must decide how to retrieve it safely. The situation is familiar and realistic, which helps children understand how quickly danger can appear in everyday play.

**Positive behaviors (score increases):**

- Checking both directions carefully before stepping into the street
- Selecting a safe character (no headphones, bright clothing), just like in the Donut scenario
- Following the coin-guided safe path instead of running straight toward the ball

**Additional risk:** A collision with a truck is possible in this scenario, adding urgency and reinforcing the consequences of unsafe behavior.

## Implementation

The full implementation includes ten core systems working together to create a believable, educational traffic environment:

- Guidance messages that explain safe actions to the child during training
- Coins that visually mark safe walking paths
- Car movement logic that simulates realistic traffic while preventing impossible or unfair collisions
- A traffic-light system controlling both player and vehicle behavior
- NPC pedestrians that make the scene feel more alive
- A scoring engine that evaluates safe and unsafe behavior in real time
- A character-selection menu that emphasizes safety traits (clothing color, no headphones)
- Speed-control logic that encourages slow, careful movement instead of running into the street
- Ball mechanics, including rolling, picking up, and dropping the ball
- Game menus for navigation, scenario selection, and overall flow

## User study and results

I evaluated the game with 18 boys in 2nd and 3rd grade. Each scenario included three phases: pre-test, training, and post-test. Children first played without guidance, then went through the training experience, and finally repeated the scenario to measure learning gains.

<div class="figure-row">

![Child playing the traffic game on a laptop](/images/projects/road-safety-game/study-1.jpg)

![Two children playing the traffic game together](/images/projects/road-safety-game/study-2.jpg)

</div>

*Figure 1. The Donut scenario during classroom testing. Figure 2. The Ball scenario played collaboratively.*

The results showed clear improvement in safe behavior:

- 88% of children scored higher in the Donut scenario.
- 55% of children improved their score in the Ball scenario.

![Charts of participants' scores in the Donut and Ball scenarios](/images/projects/road-safety-game/results.jpg)

*Scores obtained by the participants*

These outcomes suggest that the game effectively teaches children how to behave more safely in common traffic situations and strengthens their hazard-perception skills.

This work was published at IEEE IEIT 2023: [Implementing a Serious Traffic Game to Improve Children's Road Awareness Skills](https://ieeexplore.ieee.org/abstract/document/10335530).

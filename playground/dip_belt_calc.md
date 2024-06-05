---
layout: playground
title: Dip Belt Calculator
permalink: /playground/dip-belt-calculator
excerpt: A calculator to determine what weight plates to put on a dip belt, useful for calisthenics progression.

---

<style>
    label { 
        font-weight: bold;
    }

    input, label {
        display: block;
    }

    input + label {
        margin-top: 10px;
    }

    input + input {
        margin-top: 20px;
    }

    input[type="submit"] {
        padding: 5px 15px;
    }

    hr {
        margin: 20px 0;
    }

    #result {
        margin-top: 10px;
        padding-top: 10px;
        min-height: 150px;
    }

    .plate {
        text-align: center;
        border: 1px solid #6f6f6f;
        display: inline-block;
        font-size: 14px;
        width: 23px;
        background-color: #333;
        color: #fff;
        border-radius: 5px;
    }

    .plate + .plate {
        border-left: none;
    }

    img {
        max-width: 450px;
    }
</style>

This tool determines what weight plates to put on a dip belt to reach a target weight, while staying balanced. This is helpful for calisthenics progression.

Input your desired **Target Weight** and **Available Weights**, then click **Submit**. Use the same weight unit for both fields.

<form id='dipWeightForm'>
    <label for='targetWeight'>Target Weight</label>
    <input type='number' min='5' max='200' step='5' placeholder='35' required='required' 
        autocomplete='on' name='targetWeight' id='targetWeight' />
    <label for='availableWeights'>Available Weights</label>
    <input type='text' placeholder='5, 10, 25, 45' pattern='^[0-9]+(,\s*[0-9]+)*$' required='required' 
        title='Must be a comma-separated list of numbers' name='availableWeights' autocomplete='on' id='availableWeights' />
    <input type='submit' value='Submit' action='javascript:void(0);'>
</form>

<div id='result'>

</div>

---

# Notes

* While decimal values e.g. `2.5` for weight can technically be inputted and be factored in due to JS's lazy variables, this has not been tested.
* The algorithm prefers putting the heaviest weight(s) in the center, while using as few plates as possible, and the layout must be balanced.
* More unusual configurations such as even distribution (e.g. `15-10-15-10-15`) or heaviest plates outside (e.g. `45-15-45`) are not currently supported.

# Context

![Dip Belt](../assets/dip_belt.jpg)

A dip belt is commonly used to add weight to pull-ups and dips, which has a chain to put weights on – such as plates or a kettlebell. This calculator is meant to determine the optimal plate layout to put on the dip belt as you progress higher.

The main difference between a barbell and dip belt is that a standard barbell by itself weights 45lb, while the dip belt weighs basically nothing and can have any weight configuration. However, both should use weights in a balanced configuration to target muscles evenly.

For a dip belt, the preference is to use the heaviest plates available that are compatible with the target weight, and to center the heaviest plate(s) for stability. Smaller plates should then be placed evenly outwards. 

One issue with dip belts is that increasing the weight progressively requires new weight configurations. For example, if you go from 25lb to 30lbs, you may go from one 25lb plate, to three 10lb plates, or two 15lb plates. This all depends on what weights are available.

If you are unable to get a good configuration for a target weight using the calculator, then you can use a smaller target with higher reps (while keeping reps within ideal hypertrophy range), or try going higher.

Also, for higher weights in the 100-200 range, viable configurations (with an amount of plates that will actually fit on a belt) become rare. However, at this range it's worth questioning how much further you want to go with weight, due to the increased risk of injury. It might make more sense to try different variations of the exercise or a barbell version that targets similar muscles, instead of continuing to increase weight on a dip belt.

# Programming details

The usefulness of this calculator is debatable, since most people other than powerlifters probably wouldn't think twice about what weights to put on a dip belt or barbell. 

However, I became interested in this problem from a programming perspective about half a year ago, when I got into weighted dips and wanted to make gradual progress. I used Javascript for convenience.

After getting inconsistent results with initial experiments, I realized that this was a variant of the [coin change problem](https://en.wikipedia.org/wiki/Change-making_problem), which has many example solutions out there.

However, the dip belt problem had an important distinction from the coin change problem – it needed to be a centrally balanced set of numbers that added up to the target, with the least amount possible. Therefore, I needed to get every combination, not just the number of combinations or the most optimal combination.

The current solution is brute force and pretty inefficient, where it considers every possible combination of every available plate that add up to the target weight, and then de-duplicates the combinations before attempting to find the most optimal combinations. But it works for most cases I've tried.

I have decided to publish this now despite the lack of performance optimization / polish, because this project has been on and off for too long.

*Last updated:* June 2024

<script src='/js/jquery-2.2.1.min.js' type="text/javascript"></script>
<script src='/js/dip_belt_calc.js' type="text/javascript"></script>
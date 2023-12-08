---
layout: playground
title: Dip Belt Calculator
permalink: /playground/dip-belt-calculator

---

<style>
    input, label {
        display: block;
    }

    input + label {
        margin-top: 10px;
    }

    input + input {
        margin-top: 20px;
    }

    hr {
        margin: 20px 0;
    }

    #result {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1p solid #ccc;
    }

    .plate {
        text-align: center;    ;
        border: 1px solid #333;
        display: inline-block;
        font-size: 14px;
        width: 23px;
    }
</style>

Input your desired **Target Weight** and **Available Weights**, then click **Submit**.

<form id='dipWeightForm'>
    <label for='targetWeight'>Target Weight</label>
    <input type='number' min='5' step='5' placeholder='35' required='required' autocomplete='on' name='targetWeight' id='targetWeight' />
    <label for='availableWeights'>Available Weights</label>
    <input type='text' placeholder='5, 10, 25, 45' pattern='^[0-9]+(,\s*[0-9]+)*$' required='required' 
        title='Must be a comma-separated list of numbers' name='availableWeights' autocomplete='on' id='availableWeights' />
    <input type='submit' value='Submit' action='javascript:void(0);'>
</form>

<div id='result'>

</div>

---

# Explanation / Methodology

A dip belt is commonly used to add weight to pullups and dips. 

The main difference between a barbell and dip belt is that a standard barbell itself is fixed at 45lb, while the dip belt can have any weight configuration. However both should be balanced to target muscles bilaterally.

For a dip belt, the preference is to use the heaviest plates available that are compatible with the target weight, and to center the heaviest plate(s) for stability. Smaller plates should then be placed evenly outwards. 

One issue with dip belts is that increasing the weight progressively requires new weight configurations. For example, if you go from 25lb to 30lbs, you may go from one 25lb plate, to requiring three 10lb plates or two 15lb's. This all depends on what plate weights are available to you.

This calculator simply tries to place the heaviest weight(s) in the center, and then balances evenly outwards using the available weights.

If you are unable to get a good configuration for a target weight, then you can use a smaller target with higher reps (while keeping reps within ideal hypertrophy range).

Also, for higher weights in the 100-200 range, viable configurations (with an amount of plates that will actually fit on a belt) become more rare. But in the first place, it's unrealistic to target more than 100% of your body weight in weighted calisthenics. 

So if this point is reached, it makes more sense to try different variations of the exercise, or a barbell version that targets similar muscles, instead of continuing to increase weight on a dip belt.
  
<script src='/js/jquery-2.2.1.min.js' type="text/javascript"></script>
<script src='/js/dip_belt_calc.js' type="text/javascript"></script>
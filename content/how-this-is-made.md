---
id: cafe-how-this-is-made
title: How Halfpenny Coffee is made
description: Where the prices on the menu come from, who can change them and how to try a café site of your own.
template: cafe
authoring: blocks-v3
---

# How Halfpenny Coffee is made

An espresso at Halfpenny costs 2.80. Suppose tomorrow it costs 3.00. What would we have to change?

## Where the price is written {#where-the-price-is-written}

The whole menu is a list in a text file. Each drink takes one line.

:::cafe-menu-line

Change the price below. It’s only an example, so the real menu stays as it is.

### In the file

`- **Espresso** *`**2.80**`* Double shot, our house blend from Northside Roasters.`

### On the menu

**Espresso** *2.80*

Double shot, our house blend from Northside Roasters.

:::

The little stars say which part is the name and which is the price. The design does the rest.

You can look at [the finished menu](cafe:menu) and at
[the file it comes from](https://github.com/foliwake/foliwake-cafe/blob/main/content/menu.md?plain=1).

## Who can change it? {#who-can-change-it}

Anyone who has the files and a text editor. That can be you, or the person who looks after your site.

Some things are written more than once. The flat white is on the [home page](cafe:index) as well as on the menu,
so a new price has to be typed twice. The opening hours are in three places: the home page,
the [visit page](cafe:visit) and the bottom of every page.

## Before customers see it {#before-customers-see-it}

Saving the file changes only your own copy. Foliwake, the program behind this site, can then show you
the new pages before your customers see them. If something is wrong, correct it and look again.
When you publish, customers get the pages you checked.

Previewing and publishing mean typing commands. There is no menu editor with buttons here.

## Could I have one? {#could-i-have-one}

Halfpenny is an imaginary café, but its site is real and you can copy it. Keep the design,
and put in your own name, menu, photographs and opening hours.
It shows a menu and says where to find you. It doesn’t take orders or bookings.

The code costs nothing. The words and the drawn map are free to reuse,
and the photographs come with the [Unsplash licence](https://unsplash.com/license).
You would still need a place to host the site and someone to set it up. What that costs depends on whom you ask.

Foliwake is still an early beta, and [its makers advise](https://foliwake.org/) against using it
for a real business yet.

## Try it yourself {#try-it-yourself}

You can run a copy on your own computer. It takes a few commands,
so you may want to send the link below to the person who makes your website.

[Get the files and the instructions](https://github.com/foliwake/foliwake-cafe/blob/main/HOW-IT-IS-MADE.md#4-build-the-sample)

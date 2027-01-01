/* Trainer data, one entry per discipline. Ability names are Imperial, like the rest of the data. Levels are from Jedipedia's 8.0 discipline page. */
window.TRAIN = {
  shieldtech: {
    /* level each ability is learned */
    lv:{'Rapid Shots':1,'Rocket Punch':1,'Flame Burst':1,'Rail Shot':4,'Flame Sweep':7,'Determination':10,'Quell':12,'Vent Heat':13,'Energy Yield':15,'Firestorm':15,'Energy Shield':17,'Heavy Flamethrower':23,'Neural Dart':23,'Sonic Missile':31,'Kolto Overload':32,'Heat Blast':35,'Payday':39,'Explosive Fuel':40,'Rising Phoenix':47,'Shatter Slug':47,'Shoulder Cannon':60,'Oil Slick':60,'Hydraulic Overrides':68,'Personal Heavy Ordnance':83},
    /* before you learn the first ability, its key holds the second one */
    before:{'Heavy Flamethrower':'Firestorm','Payday':'Heat Blast','Personal Heavy Ordnance':'Shoulder Cannon'},
    opener:{
      far:[['Personal Heavy Ordnance','Before the pull, so the missiles are loaded.','off'],['Rising Phoenix','Gets you in from 10 to 30m and makes your next two {Flame Burst}s free.'],['Rocket Punch','Sets off your cylinder. That gives a {Heat Screen} charge and puts damage over time on the target.'],['Flame Burst','Free after {Rising Phoenix}.'],['Rail Shot','Works now because the target has damage over time on it. Second {Heat Screen} charge.'],['Explosive Fuel','Off the GCD, just before the channel.','off'],['Heavy Flamethrower','3s channel. Then start the priority list.','ch']],
      near:[['Personal Heavy Ordnance','Before the pull, so the missiles are loaded.','off'],['Heavy Flamethrower','3s channel in a 10m cone. Good first threat.','ch'],['Rocket Punch','Sets off your cylinder. That gives a {Heat Screen} charge and puts damage over time on the target.'],['Flame Burst','Filler while your bigger hits come up.'],['Rail Shot','Works now because the target has damage over time on it. Second {Heat Screen} charge.'],['Explosive Fuel','Off the GCD, just before the channel.','off'],['Heavy Flamethrower','Only because its proc reset it. If it is still on cooldown in game, play the "Close, no reset" opener.','ch']],
      noreset:[['Personal Heavy Ordnance','Before the pull, so the missiles are loaded.','off'],['Heavy Flamethrower','3s channel in a 10m cone. This starts its 18s cooldown.','ch'],['Rocket Punch','Sets off your cylinder. That gives a {Heat Screen} charge and puts damage over time on the target.'],['Flame Burst','Filler while your bigger hits come up.'],['Rail Shot','Works now because the target has damage over time on it. Second {Heat Screen} charge.'],['Shatter Slug','{Heavy Flamethrower} is still on cooldown, so this is the next attack that is ready.'],['Flame Burst','Filler. {Rocket Punch} is back right after this.']]},
    /* rotation drill, highest first: [ability, note, needs its proc] */
    prio:[['Payday','3 charges'],['Heavy Flamethrower'],['Rocket Punch'],['Rail Shot'],['Shatter Slug'],['Heavy Flamethrower','proc',1],['Flame Sweep','2+ targets'],['Flame Burst'],['Rapid Shots','low energy']],
    absorb:[['Energy Yield','Press it as the hit comes in. With the Supercommando implant it absorbs damage for 3s.','off'],['Rocket Punch','Fills the time while the 3s shield is up.'],['Rail Shot','Fills the rest of it.'],['Payday','{Energy Yield} reset it and filled your charges. Press it once the 3s shield is gone.','off']],
    absorbLow:[['Energy Yield','Press it as the hit comes in.','off'],['Rocket Punch','Builds a {Heat Screen} charge.'],['Rail Shot','Builds another one.'],['Payday','Only once it is off cooldown and you have 3 charges. {Energy Yield} does not reset it until level 83.','off']],
    calls:[
      ['Tank buster next. You have 3 {Heat Screen} charges and {Payday} is ready.','Payday','25% more absorb for 6s. This is what you were saving it for.'],
      ['Big hit in 2 seconds. {Payday} is on cooldown.','Energy Yield','The start of your emergency absorb series.'],
      ['The boss starts 15 seconds of heavy damage on you.','Energy Shield','25% less damage for 15s, whatever the damage type.'],
      ['Your health is sliding and the next hits may take you under 35%.','Kolto Overload','It waits until you reach 35%, then heals you. Press it before you get there.'],
      ['A pack of melee adds is beating on you in one spot.','Oil Slick','15% less accuracy for everything standing in it, for 10s.'],
      ['One add breaks loose and runs at the healer.','Neural Dart','Single taunt, 30m range.'],
      ['Three adds run at the healer.','Sonic Missile','Your group taunt.'],
      ['Lots of ordinary hits are coming and your other defensives are on cooldown.','Explosive Fuel','35% more defense chance while it runs.',68],
      ['The boss is about to knock you back.','Hydraulic Overrides','Immune to knockbacks, roots and slows for 8s. Needs the level 68 pick.'],
      ['An add starts a heal you can interrupt.','Quell','Your interrupt.'],
      ['You are stunned and a big hit is coming.','Determination','Breaks the stun so you can press something else.']]
  }
};

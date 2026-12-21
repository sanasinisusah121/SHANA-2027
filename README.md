# SHANA 2027 • Cedar House Final
Extract the complete ZIP, then open index.html in desktop Chrome with WebGL 2. The model, voice clips and rendering scripts are local. No server or installation is required.

Wait for Ready to explore, then select Start Simulation. The progress indicator follows the loading stages and includes the first 3D render.

## Your first delivery
1. Leave Phone and Office selected. Press Find & deliver.
2. SHANA visits rooms until she finds the phone, reaches for it, carries it to the office and releases it on the desk extension.
3. Try Cold drink, Coffee or Sandwich. Choose the destination and press Prepare & deliver. The six room buttons above the selectors are for walking without an order.

The cooler opens for a cold drink. The coffee dispenser fills a cup. The sandwich is ready on a plate. Each new order of the same type restages that item at its source. The phone is placed at a random station outside the requested destination. Each room has four separate delivery places.

## Controls
- Follow, Room and Floor plan change the camera. Drag to orbit or scroll to zoom. The automatic close-up shows pickup and placement unless Floor plan is active.
- Press 1x to cycle through 2x and 4x simulation speed. Speech stays at normal speed. Use 1x for complete dialogue.
- Sound on/off toggles the spoken responses. English captions are automatic. The simulation accepts menu commands, with one active task at a time.
- The model can take several seconds to appear. Keep all folders together.

## Implementation
The phone uses an overhand pinch. The thumb and fingers close at different angles along opposite edges. The sandwich stays on a plate with a raised stand at each station. SHANA slides a palm below it, lifts it level and withdraws the hand after the plate rests on the stand. Carried objects follow programmed poses rather than a dynamic friction simulation.
SHANA steps back before turning. Furniture footprints constrain the body position and shorten the stride near tables. Arm reach, a forward lean and hand retraction help keep the fingers clear of the surface. The collision shapes approximate the furniture.

The simulation uses waypoints, stored station positions, an articulated arm with a two-link inverse kinematics solver, animated fingers and scripted item attachment. Contact is approximate. Search uses simulation coordinates. There is no camera recognition, rigid-body grasp solver, full cooking process, or person-to-person handoff. Food and drinks are delivered to a surface.

house.js builds the rooms. service.js defines items, arm movement and task sequencing. motion.js controls the camera, character and audio. English synthetic speech was generated with Flite SLT. lines.js contains phoneme timing for the WAV files in voice. character.js contains the V3.1 GLB in base64. The Three.js license is in vendor.

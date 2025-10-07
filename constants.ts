import { GdScriptConcept } from './types';

export const SCRIPT_CONCEPTS: GdScriptConcept[] = [
  {
    key: 'player_movement',
    title: 'Player (Runner) Movement',
    description: 'Basic top-down movement for the runner, constrained within game bounds.',
    prompt: `
      Generate a GDScript for a Godot 4.x CharacterBody2D node named 'Player'.
      The script should handle top-down movement using the 'ui_up', 'ui_down', 'ui_left', and 'ui_right' input actions.
      The player should have an export variable 'speed' with a default value of 200.0.
      The movement should be velocity-based. The script should be well-commented.
    `
  },
  {
    key: 'defender_movement',
    title: 'Defender (Line Guard) Movement',
    description: 'Movement for a defender, restricted to a single horizontal or vertical line.',
    prompt: `
      Generate a GDScript for a Godot 4.x CharacterBody2D node named 'Defender'.
      The script should restrict movement to a single axis.
      Add an export enum 'Axis' with values 'HORIZONTAL' and 'VERTICAL'.
      Based on the selected axis, the defender should only move left/right (using 'ui_left'/'ui_right') or up/down (using 'ui_up'/'ui_down').
      The script should have an export variable 'speed' with a default of 150.0.
      The script should be well-commented.
    `
  },
  {
    key: 'tagging_logic',
    title: 'Tagging Logic',
    description: 'Detecting when a defender tags a runner using Area2D.',
    prompt: `
      Generate a GDScript for a Godot 4.x Area2D node named 'TagArea' that would be a child of a 'Defender' CharacterBody2D.
      This script should detect when a body enters its collision shape.
      If the entering body is in the 'runners' group, it should emit a custom signal called 'runner_tagged' and pass the runner's body as an argument.
      The script should be well-commented, explaining how to connect the signal.
    `
  },
  {
    key: 'game_manager',
    title: 'Game Manager',
    description: 'A basic singleton script to manage game state, score, and win/loss conditions.',
    prompt: `
      Generate a GDScript for a Godot 4.x Node named 'GameManager'.
      This script should act as a basic game state manager.
      It should have variables to track the runners' score and the number of runners left.
      Create functions 'on_runner_tagged(runner)' and 'on_runner_scored(runner)'.
      The 'on_runner_tagged' function should decrement the runner count and check for a 'defenders_win' condition.
      The 'on_runner_scored' function should increment the score and check for a 'runners_win' condition.
      Add placeholders for the win condition logic. The script should be well-commented.
    `
  },
  {
    key: 'start_finish_lines',
    title: 'Start & Finish Lines',
    description: 'Logic for scoring when a runner crosses the finish line.',
    prompt: `
      Generate a GDScript for a Godot 4.x Area2D node named 'FinishLine'.
      This script should detect when a body enters its collision shape.
      If the entering body is a 'Player' (runner) that has successfully crossed all defender lines (you can assume a variable 'can_score' on the Player is true), it should emit a signal 'runner_scored'.
      The script should be well-commented, explaining how a GameManager would listen to this signal.
    `
  }
];

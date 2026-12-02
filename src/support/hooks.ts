import { Before, After } from '@cucumber/cucumber';
import { CustomWorld } from './world';

// One fresh browser per scenario: init() builds the driver and puts it in
// the World (the per-scenario box); cleanup() closes it after the scenario.
Before(async function (this: CustomWorld) {
  await this.init();
});

After(async function (this: CustomWorld) {
  await this.cleanup();
});

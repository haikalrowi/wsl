const vm = require("node:vm");
const vscode = require("vscode");
const packageJson = require("./package.json");

const outputChannel = vscode.window.createOutputChannel(packageJson.name);
const vmContext = vm.createContext({
  vscode: vscode,
  JSON: JSON,
  outputChannel: outputChannel,
});

async function runCommand(
  /** @type {(typeof packageJson)['contributes']['commands'][number]} */ command,
) {
  if (command.eval) {
    await Promise.resolve(vm.runInContext(command.eval, vmContext));
  } else if (command.program) {
    const task = new vscode.Task(
      {
        type: "shell",
        command: command.command,
      },
      vscode.TaskScope.Global,
      command.title,
      packageJson.name,
      new vscode.ShellExecution(command.program, command.args, {
        cwd: "${fileWorkspaceFolder}",
      }),
    );
    await vscode.tasks.executeTask(task);
  }
}

module.exports = {
  activate(/** @type {import('vscode').ExtensionContext} */ context) {
    for (const item of packageJson.contributes.commands) {
      context.subscriptions.push(
        vscode.commands.registerCommand(item.command, () => {
          vscode.window
            .withProgress(
              {
                location: vscode.ProgressLocation.Notification,
                title: item.title,
              },
              () => runCommand(item),
            )
            .then(
              () => {
                vscode.window.showInformationMessage(
                  JSON.stringify(item.title, null, 2),
                );
              },
              (error) => {
                if (
                  error &&
                  typeof error === "object" &&
                  "name" in error &&
                  "message" in error
                ) {
                  vscode.window.showErrorMessage(
                    `${error.name}: ${error.message} (${item.title})`,
                  );
                }
              },
            );
        }),
      );
    }
    vscode.window.withProgress(
      {
        location: vscode.ProgressLocation.Notification,
        title: packageJson.name,
      },
      () => new Promise((resolve) => setTimeout(resolve, 13000)),
    );
  },
};

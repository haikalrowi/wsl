const vm = require("node:vm");
const vscode = require("vscode");
const packageJson = require("./package.json");

function activate(/** @type {import('vscode').ExtensionContext} */ context) {
  const vmContext = vm.createContext({
    vscode: vscode,
    JSON: JSON,
  });
  for (const item of packageJson.contributes.commands) {
    context.subscriptions.push(
      vscode.commands.registerCommand(item.command, async () => {
        try {
          if (item.eval) {
            await Promise.resolve(vm.runInContext(item.eval, vmContext));
          } else if (item.program) {
            const task = new vscode.Task(
              {
                type: "shell",
                command: item.command,
              },
              vscode.TaskScope.Global,
              item.command,
              packageJson.name,
              new vscode.ShellExecution(item.program, item.args, {
                cwd: "${fileWorkspaceFolder}",
              }),
            );
            await vscode.tasks.executeTask(task);
          }
        } catch (error) {
          if (error instanceof Error) {
            vscode.window.showErrorMessage(`${error.name}: ${error.message}`);
          }
        }
      }),
    );
  }
  vscode.window.setStatusBarMessage("$(sync~spin)", 13000);
}

module.exports = { activate };

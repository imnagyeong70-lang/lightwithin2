gdjs.Untitled_32scene7Code = {};
gdjs.Untitled_32scene7Code.localVariables = [];
gdjs.Untitled_32scene7Code.idToCallbackMap = new Map();
gdjs.Untitled_32scene7Code.GDrldjrdmfObjects1= [];
gdjs.Untitled_32scene7Code.GDrldjrdmfObjects2= [];
gdjs.Untitled_32scene7Code.GDwkflekqrhObjects1= [];
gdjs.Untitled_32scene7Code.GDwkflekqrhObjects2= [];
gdjs.Untitled_32scene7Code.GDdltekssObjects1= [];
gdjs.Untitled_32scene7Code.GDdltekssObjects2= [];
gdjs.Untitled_32scene7Code.GDwjddmfObjects1= [];
gdjs.Untitled_32scene7Code.GDwjddmfObjects2= [];
gdjs.Untitled_32scene7Code.GDqjqdlwlObjects1= [];
gdjs.Untitled_32scene7Code.GDqjqdlwlObjects2= [];
gdjs.Untitled_32scene7Code.GDekdtlsObjects1= [];
gdjs.Untitled_32scene7Code.GDekdtlsObjects2= [];


gdjs.Untitled_32scene7Code.asyncCallback12394164 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32scene7Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("dltekss"), gdjs.Untitled_32scene7Code.GDdltekssObjects2);
gdjs.copyArray(runtimeScene.getObjects("wkflekqrh"), gdjs.Untitled_32scene7Code.GDwkflekqrhObjects2);
{for(var i = 0, len = gdjs.Untitled_32scene7Code.GDwkflekqrhObjects2.length ;i < len;++i) {
    gdjs.Untitled_32scene7Code.GDwkflekqrhObjects2[i].hide();
}
}
{for(var i = 0, len = gdjs.Untitled_32scene7Code.GDdltekssObjects2.length ;i < len;++i) {
    gdjs.Untitled_32scene7Code.GDdltekssObjects2[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
gdjs.Untitled_32scene7Code.localVariables.length = 0;
}
gdjs.Untitled_32scene7Code.idToCallbackMap.set(12394164, gdjs.Untitled_32scene7Code.asyncCallback12394164);
gdjs.Untitled_32scene7Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32scene7Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.Untitled_32scene7Code.asyncCallback12394164(runtimeScene, asyncObjectsList)), 12394164, asyncObjectsList);
}
}

}


};gdjs.Untitled_32scene7Code.asyncCallback12395388 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Untitled_32scene7Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Untitled scene5", false);
}
gdjs.Untitled_32scene7Code.localVariables.length = 0;
}
gdjs.Untitled_32scene7Code.idToCallbackMap.set(12395388, gdjs.Untitled_32scene7Code.asyncCallback12395388);
gdjs.Untitled_32scene7Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Untitled_32scene7Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.2), (runtimeScene) => (gdjs.Untitled_32scene7Code.asyncCallback12395388(runtimeScene, asyncObjectsList)), 12395388, asyncObjectsList);
}
}

}


};gdjs.Untitled_32scene7Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("dltekss"), gdjs.Untitled_32scene7Code.GDdltekssObjects1);
{for(var i = 0, len = gdjs.Untitled_32scene7Code.GDdltekssObjects1.length ;i < len;++i) {
    gdjs.Untitled_32scene7Code.GDdltekssObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Untitled_32scene7Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 1);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
if (isConditionTrue_0) {

{ //Subevents
gdjs.Untitled_32scene7Code.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.Untitled_32scene7Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Untitled_32scene7Code.GDrldjrdmfObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDrldjrdmfObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDwkflekqrhObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDwkflekqrhObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDdltekssObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDdltekssObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDwjddmfObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDwjddmfObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDqjqdlwlObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDqjqdlwlObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDekdtlsObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDekdtlsObjects2.length = 0;

gdjs.Untitled_32scene7Code.eventsList2(runtimeScene);
gdjs.Untitled_32scene7Code.GDrldjrdmfObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDrldjrdmfObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDwkflekqrhObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDwkflekqrhObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDdltekssObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDdltekssObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDwjddmfObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDwjddmfObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDqjqdlwlObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDqjqdlwlObjects2.length = 0;
gdjs.Untitled_32scene7Code.GDekdtlsObjects1.length = 0;
gdjs.Untitled_32scene7Code.GDekdtlsObjects2.length = 0;


return;

}

gdjs['Untitled_32scene7Code'] = gdjs.Untitled_32scene7Code;
